const Student = require("../models/Student");

const createStudent = async (req,res)=>{
    try{
        const student = await Student.create(req.body);
        res.status(201).json(student);
    }catch(error){
        console.error(error); 
        res.status(500).json({message: error.message});
    }
};

const getStudent = async(req,res) => {
    try{
        const student = await Student.find();
        res.status(200).json(student);

    }catch(error){
        console.error(error); 
        res.status(500).json({message: error.message});
    }
};

const updateStudent = async (req,res)=> {
    try{
        const student  = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        res.status(200).json(student);
    }catch(error){
        console.error(error); 
        res.status(500).json({message:error.message});
    }
};

const deleteStudent = async(req,res) =>{
    try{
        await Student.findByIdAndDelete(req.params.id);
        res.status(200).json({messsage: "Student Deleted Successfully"});
    }catch(error){
        console.error(error); 
        res.status(500).json({message : error.message});
    }
};

module.exports = {
    createStudent,
    getStudent,
    updateStudent,
    deleteStudent

};