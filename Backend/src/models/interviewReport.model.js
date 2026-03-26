import mongoose from "mongoose";

/** 
 * - job description schema :String
 * - resume text : String
 * - self description : String
 * 
 * - matchScore : Number
 * 
 * - Technical Questions :
 *          [{
 *           question : "",
 *           intention : "",
 *           answer : "",
 *           }]
 * - Behavioural Questions : [
 * {
 *          question : "",
 *         intention : "",
 *        answer : "",
 * }
 * ] 
 * 
 * - Skill gaps : [{
 *         skill : "",
 *          severity: {
 *          type : String,
 *          enum : ["low","medium","high"]
 * }
 * }]
*/

const technicalQuestionSchema = new mongoose.Schema({
    question : {
        type : String,
        required : [true, "Technical question is required"]
    },
    intention : {
        type : String,
        required : [true, "Intention behind technical question is required"]
    },
    answer : {
        type : String,
        required : [true, "Answer for technical question is required"]
    }
},{
        _id : false
})

const behaviouralQuestionSchema = new mongoose.Schema({
    question : {
        type : String,
        required : [true, "Behavioural question is required"]
    },
    intention : {
        type : String,
        required : [true, "Intention behind behavioural question is required"]
    },
    answer : {
        type : String,
        required : [true, "Answer for behavioural question is required"]
    }
},{
        _id : false
})

const skillGapSchema = new mongoose.Schema({
    skill : {
        type : String,
        required : [true, "Skill gap is required"]
    },
    severity : {
        type : String,
        enum : ["low","medium","high"],
        required : [true, "Severity of skill gap is required"]
    }
},{
        _id : false 

})

const preparationPlanSchema = new mongoose.Schema({
    day:{
        type : Number,
        required : [true, "Day number is required for preparation plan"]
    },
    focus:{
        type: String,
        required : [true, "Focus of the day is required for preparation plan"]
    },
    tasks: [
        {
          type: String,
            required: [true, "Task description is required for preparation plan"]  
        }
    ]
})

const interviewReportSchema = new mongoose.Schema({
    jobDescription : {
        type : String,
        required : [true, "Job description is required"]
    },
    resume : {
        type : String,
    },
    selfDescription : {
        type : String,
    },
    matchScore : {
        type : Number,
        min : 0,
        max : 100
    },
    technicalquestions: [technicalQuestionSchema],
    behaviouralQuestions : [behaviouralQuestionSchema],
    skillGaps : [skillGapSchema],
    preparationPlan : [preparationPlanSchema]
},{
    timestamps : true   
})

export const interviewReportModel = mongoose.model("InterviewReport", interviewReportSchema);
