let users = [];
let jobs = [];
let applications = [];

// Navigation

function showPage(page){

document.getElementById("home").classList.add("hidden");
document.getElementById("jobs").classList.add("hidden");
document.getElementById("apply").classList.add("hidden");
document.getElementById("dashboard").classList.add("hidden");

document.getElementById(page).classList.remove("hidden");

if(page === "jobs"){
displayJobs();
}

}


// Candidate Registration

function registerUser(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let role = document.getElementById("role").value;

users.push({
name:name,
email:email,
password:password,
role:role
});

alert("User Registered Successfully");

}


// Recruiter Post Job

function postJob(){

let title = document.getElementById("jobTitle").value;
let company = document.getElementById("company").value;
let description = document.getElementById("description").value;

jobs.push({
title:title,
company:company,
description:description
});

alert("Job Posted Successfully");

}


// Display Job Listings

function displayJobs(){

let list = document.getElementById("jobList");

list.innerHTML = "";

jobs.forEach(job => {

let div = document.createElement("div");

div.className = "job-card";

div.innerHTML = `
<h3>${job.title}</h3>
<p><b>Company:</b> ${job.company}</p>
<p>${job.description}</p>
`;

list.appendChild(div);

});

}


// Apply for Job

function applyJob(){

let jobID = document.getElementById("jobID").value;
let candidateID = document.getElementById("candidateID").value;
let resume = document.getElementById("resume").value;

applications.push({
jobID:jobID,
candidateID:candidateID,
resume:resume
});

alert("Application Submitted Successfully");

}