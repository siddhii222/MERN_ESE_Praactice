const Employee = require("../models/Employee");

exports.addEmployee = async (req, res) => {

    try {

        const {
            name,
            email,
            department,
            skills,
            performanceScore,
            experience
        } = req.body;

        const existingEmployee = await Employee.findOne({ email });

        if (existingEmployee) {
            return res.status(400).json({
                message: "Employee already exists"
            });
        }

        const employee = await Employee.create({
            name,
            email,
            department,
            skills,
            performanceScore: Number(performanceScore),
            experience: Number(experience)
        });

        res.status(201).json({
            message: "Employee Added Successfully",
            employee
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
};

exports.getEmployees = async (req, res) => {

    try {

        const employees = await Employee.find();

        res.status(200).json(employees);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
};

exports.searchEmployee = async (req, res) => {

    try {

        const department = req.query.department;

        const employees = await Employee.find({
            department
        });

        res.status(200).json(employees);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
};

exports.updateEmployee = async (req, res) => {

    try {

        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            {
                ...req.body,
                performanceScore: Number(req.body.performanceScore),
                experience: Number(req.body.experience)
            },
            { new: true }
        );

        res.status(200).json(employee);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteEmployee = async (req, res) => {

    try {

        await Employee.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Employee Deleted Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
};