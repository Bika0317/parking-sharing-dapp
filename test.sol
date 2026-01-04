// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title 共享車位系統（多角色版：同一個地址可同時是房東/租客/Officer）
contract ParkingSharingMultiRole {

    // -------------------------
    // 1) 角色系統
    // -------------------------
    struct UserRoles {
        bool isLandlord;
        bool isTenant;
        bool isOfficer;
    }

    mapping(address => UserRoles) private userRoles;

    event RoleUpdated(address indexed user, bool isLandlord, bool isTenant, bool isOfficer);

    function registerAsLandlord() external {
        require(!userRoles[msg.sender].isLandlord, "Already landlord");
        userRoles[msg.sender].isLandlord = true;
        UserRoles storage r = userRoles[msg.sender];
        emit RoleUpdated(msg.sender, r.isLandlord, r.isTenant, r.isOfficer);
    }

    function registerAsTenant() external {
        require(!userRoles[msg.sender].isTenant, "Already tenant");
        userRoles[msg.sender].isTenant = true;
        UserRoles storage r = userRoles[msg.sender];
        emit RoleUpdated(msg.sender, r.isLandlord, r.isTenant, r.isOfficer);
    }

    function registerAsOfficer() external {
        require(!userRoles[msg.sender].isOfficer, "Already officer");
        userRoles[msg.sender].isOfficer = true;
        UserRoles storage r = userRoles[msg.sender];
        emit RoleUpdated(msg.sender, r.isLandlord, r.isTenant, r.isOfficer);
    }

    function getRoles(address user) external view returns (bool, bool, bool) {
        UserRoles storage r = userRoles[user];
        return (r.isLandlord, r.isTenant, r.isOfficer);
    }

    modifier onlyLandlord() {
        require(userRoles[msg.sender].isLandlord, "Not landlord");
        _;
    }

    modifier onlyTenant() {
        require(userRoles[msg.sender].isTenant, "Not tenant");
        _;
    }

    modifier onlyOfficer() {
        require(userRoles[msg.sender].isOfficer, "Not officer");
        _;
    }

    // -------------------------
    // 2) 車位與租賃
    // -------------------------
    struct Spot {
        address owner;
        string location;
        uint256 hourlyRate;
        bool isAvailable;

        address currentRenter;
        uint256 currentStart;
        uint256 currentEnd;
        string vehiclePlate;
        uint256 currentFee;
    }

    struct RentalRecord {
        address renter;
        uint256 startTime;
        uint256 endTime;
        string vehiclePlate;
        uint256 feePaid;
    }

    uint256 public nextSpotId = 1;
    mapping(uint256 => Spot) public spots;
    mapping(uint256 => RentalRecord[]) public rentalHistory;

    modifier onlyLandlordOf(uint256 spotId) {
        require(spots[spotId].owner == msg.sender, "Not spot landlord");
        _;
    }

    modifier onlyCurrentRenter(uint256 spotId) {
        require(spots[spotId].currentRenter == msg.sender, "Not current renter");
        _;
    }

    // -------------------------
    // 3) 索引 / 統計
    // -------------------------
    mapping(address => uint256[]) private landlordSpots;
    mapping(address => uint256[]) private tenantRentedSpots;
    mapping(address => uint256) private tenantCurrentSpot;
    mapping(uint256 => bool) private forceDisabled;
    mapping(address => uint256) private landlordIncome;

    uint256 public totalRentCount;

    // -------------------------
    // 4) 稽核事件（Officer 查歷史用）
    // -------------------------
    event SpotRegistered(
        uint256 indexed spotId,
        address indexed landlord,
        string location,
        uint256 hourlyRate
    );

    event SpotRateUpdated(
        uint256 indexed spotId,
        uint256 newRate
    );

    event SpotAvailabilityUpdated(
        uint256 indexed spotId,
        bool available
    );

    event SpotRented(
        uint256 indexed spotId,
        address indexed renter,
        uint256 startTime,
        uint256 endTime,
        uint256 feePaid
    );

    event SpotReturned(
        uint256 indexed spotId,
        address indexed renter,
        uint256 feePaid
    );

    event SpotForceAvailabilityUpdated(
        uint256 indexed spotId,
        bool available,
        address indexed officer
    );

    // -------------------------
    // 5) 房東功能
    // -------------------------
    function registerSpot(string calldata location, uint256 hourlyRate)
        external
        onlyLandlord
        returns (uint256 spotId)
    {
        spotId = nextSpotId++;
        spots[spotId] = Spot({
            owner: msg.sender,
            location: location,
            hourlyRate: hourlyRate,
            isAvailable: true,
            currentRenter: address(0),
            currentStart: 0,
            currentEnd: 0,
            vehiclePlate: "",
            currentFee: 0
        });

        landlordSpots[msg.sender].push(spotId);

        emit SpotRegistered(spotId, msg.sender, location, hourlyRate);
        emit SpotAvailabilityUpdated(spotId, true);
    }

    function setSpotRate(uint256 spotId, uint256 newRate)
        external
        onlyLandlord
        onlyLandlordOf(spotId)
    {
        spots[spotId].hourlyRate = newRate;
        emit SpotRateUpdated(spotId, newRate);
    }

    function setMySpotAvailability(uint256 spotId, bool available)
        external
        onlyLandlord
        onlyLandlordOf(spotId)
    {
        Spot storage s = spots[spotId];
        require(s.currentRenter == address(0), "Currently rented");
        require(!forceDisabled[spotId], "Force disabled");

        s.isAvailable = available;
        emit SpotAvailabilityUpdated(spotId, available);
    }

    function getMySpots() external view returns (uint256[] memory) {
        return landlordSpots[msg.sender];
    }

    function getMyIncome() external view returns (uint256) {
        return landlordIncome[msg.sender];
    }

    // -------------------------
    // 6) 租客功能
    // -------------------------
    function getAvailableSpots() external view returns (uint256[] memory) {
        uint256 count;

        for (uint256 i = 1; i < nextSpotId; i++) {
            Spot storage s = spots[i];
            if (s.owner != address(0) && s.isAvailable && !forceDisabled[i]) {
                count++;
            }
        }

        uint256[] memory result = new uint256[](count);
        uint256 idx;

        for (uint256 i = 1; i < nextSpotId; i++) {
            Spot storage s = spots[i];
            if (s.owner != address(0) && s.isAvailable && !forceDisabled[i]) {
                result[idx++] = i;
            }
        }

        return result;
    }

    function getMyRentedSpots() external view returns (uint256[] memory) {
        return tenantRentedSpots[msg.sender];
    }

    function getMyCurrentSpot() external view returns (uint256) {
        return tenantCurrentSpot[msg.sender];
    }

    function rentSpot(uint256 spotId, uint256 durationHours, string calldata plate)
        external
        payable
        onlyTenant
    {
        Spot storage s = spots[spotId];

        require(s.owner != address(0), "Spot not exist");
        require(durationHours > 0, "Duration must be > 0");
        require(s.isAvailable && !forceDisabled[spotId], "Not rentable");
        require(tenantCurrentSpot[msg.sender] == 0, "Already renting");

        uint256 fee = s.hourlyRate * durationHours;
        require(msg.value == fee, "Wrong fee");

        s.isAvailable = false;
        s.currentRenter = msg.sender;
        s.currentStart = block.timestamp;
        s.currentEnd = block.timestamp + durationHours * 1 hours;
        s.vehiclePlate = plate;
        s.currentFee = fee;

        tenantCurrentSpot[msg.sender] = spotId;

        emit SpotRented(spotId, msg.sender, s.currentStart, s.currentEnd, fee);
        emit SpotAvailabilityUpdated(spotId, false);
    }

    function returnSpot(uint256 spotId)
        external
        onlyTenant
        onlyCurrentRenter(spotId)
    {
        Spot storage s = spots[spotId];

        uint256 fee = s.currentFee;
        address landlord = s.owner;
        address renter = s.currentRenter;

        rentalHistory[spotId].push(
            RentalRecord(
                renter,
                s.currentStart,
                block.timestamp,
                s.vehiclePlate,
                fee
            )
        );

        tenantRentedSpots[msg.sender].push(spotId);
        tenantCurrentSpot[msg.sender] = 0;

        landlordIncome[landlord] += fee;
        totalRentCount++;

        // reset
        s.currentRenter = address(0);
        s.currentStart = 0;
        s.currentEnd = 0;
        s.vehiclePlate = "";
        s.currentFee = 0;
        s.isAvailable = !forceDisabled[spotId];

        (bool ok, ) = payable(landlord).call{value: fee}("");
        require(ok, "Transfer failed");

        emit SpotReturned(spotId, renter, fee);
        emit SpotAvailabilityUpdated(spotId, s.isAvailable);
    }

    // -------------------------
    // 7) Officer（治理 / 你也可前端只做查詢）
    // -------------------------
    function forceSetAvailability(uint256 spotId, bool available)
        external
        onlyOfficer
    {
        require(spotId > 0 && spotId < nextSpotId, "Spot not exist");
        require(spots[spotId].owner != address(0), "Spot not exist");

        forceDisabled[spotId] = !available;

        if (!available) {
            spots[spotId].isAvailable = false;
        } else if (spots[spotId].currentRenter == address(0)) {
            spots[spotId].isAvailable = true;
        }

        emit SpotForceAvailabilityUpdated(spotId, available, msg.sender);
        emit SpotAvailabilityUpdated(spotId, spots[spotId].isAvailable);
    }

    function isSpotForceDisabled(uint256 spotId) external view returns (bool) {
        return forceDisabled[spotId];
    }
}
