
const adminDetails = require("./models/details/admin-details.model");
const connectToMongo = require("./Database/db");
const mongoose = require("mongoose");

const seedData = async () => {
  try {
    await connectToMongo();

    const employeeId = 123456;

    const existingAdmin = await adminDetails.findOne({
      employeeId: employeeId,
    });

    if (existingAdmin) {
      console.log("Admin already exists. No changes made.");
      return;
    }

    const adminDetail = {
      employeeId: employeeId,
      firstName: "Sundar",
      middleName: "R",
      lastName: "Pichai",
      email: "admin@gmail.com",
      phone: "1234567890",
      profile: "Faculty_Profile_123456.jpg",
      address: "123 College Street",
      city: "College City",
      state: "State",
      pincode: "123456",
      country: "India",
      gender: "male",
      dob: new Date("1990-01-01"),
      designation: "System Administrator",
      joiningDate: new Date(),
      salary: 50000,
      status: "active",
      isSuperAdmin: true,
      emergencyContact: {
        name: "Emergency Contact",
        relationship: "Spouse",
        phone: "9876543210",
      },
      bloodGroup: "O+",
      password: "admin123",
    };

    await adminDetails.create(adminDetail);

    console.log("Admin created successfully!");
    console.log("Employee ID:", employeeId);
    console.log("Password: admin123");
    console.log("Email: admin@gmail.com");

  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedData();

