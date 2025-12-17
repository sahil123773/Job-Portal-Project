let jobs = [
    { "jobId": "JOB001", "title": "Frontend Developer", "company": "TechNova", "location": "Bangalore", "experience": 1, "workMode": "Onsite", "salaryLPA": 5, "postedDate": "2025-12-10" },
    { "jobId": "JOB002", "title": "Backend Developer", "company": "CloudCore", "location": "Hyderabad", "experience": 2, "workMode": "Remote", "salaryLPA": 8, "postedDate": "2025-12-12" },
    { "jobId": "JOB003", "title": "Java Developer", "company": "Infosys", "location": "Pune", "experience": 3, "workMode": "Onsite", "salaryLPA": 7, "postedDate": "2025-12-08" },
    { "jobId": "JOB004", "title": "Software Engineer", "company": "TCS", "location": "Chennai", "experience": 0, "workMode": "Onsite", "salaryLPA": 3.5, "postedDate": "2025-12-05" },
    { "jobId": "JOB005", "title": "Full Stack Developer", "company": "StartupHub", "location": "Delhi", "experience": 2, "workMode": "Remote", "salaryLPA": 9, "postedDate": "2025-12-14" },
    { "jobId": "JOB006", "title": "UI Developer", "company": "DesignPro", "location": "Mumbai", "experience": 1, "workMode": "Hybrid", "salaryLPA": 6, "postedDate": "2025-12-09" },
    { "jobId": "JOB007", "title": "Data Analyst", "company": "DataWorks", "location": "Bangalore", "experience": 2, "workMode": "Onsite", "salaryLPA": 10, "postedDate": "2025-12-11" },
    { "jobId": "JOB008", "title": "React Developer", "company": "Webify", "location": "Noida", "experience": 1, "workMode": "Remote", "salaryLPA": 6.5, "postedDate": "2025-12-13" },
    { "jobId": "JOB009", "title": "QA Engineer", "company": "TestRight", "location": "Gurgaon", "experience": 2, "workMode": "Hybrid", "salaryLPA": 5.5, "postedDate": "2025-12-06" },
    { "jobId": "JOB010", "title": "DevOps Engineer", "company": "InfraCloud", "location": "Bangalore", "experience": 3, "workMode": "Remote", "salaryLPA": 14, "postedDate": "2025-12-15" },

    { "jobId": "JOB011", "title": "Python Developer", "company": "AILabs", "location": "Kolkata", "experience": 1, "workMode": "Onsite", "salaryLPA": 6, "postedDate": "2025-12-07" },
    { "jobId": "JOB012", "title": "Mobile App Developer", "company": "AppStack", "location": "Bangalore", "experience": 2, "workMode": "Hybrid", "salaryLPA": 9.5, "postedDate": "2025-12-10" },
    { "jobId": "JOB013", "title": "Angular Developer", "company": "EnterpriseSoft", "location": "Pune", "experience": 3, "workMode": "Onsite", "salaryLPA": 11, "postedDate": "2025-12-04" },
    { "jobId": "JOB014", "title": "Machine Learning Engineer", "company": "VisionAI", "location": "Bangalore", "experience": 2, "workMode": "Remote", "salaryLPA": 15, "postedDate": "2025-12-14" },
    { "jobId": "JOB015", "title": "System Administrator", "company": "NetSecure", "location": "Jaipur", "experience": 2, "workMode": "Onsite", "salaryLPA": 5, "postedDate": "2025-12-03" },
    { "jobId": "JOB016", "title": "Business Analyst", "company": "BizTech", "location": "Mumbai", "experience": 3, "workMode": "Hybrid", "salaryLPA": 12, "postedDate": "2025-12-01" },
    { "jobId": "JOB017", "title": "Cloud Engineer", "company": "SkyNet", "location": "Bangalore", "experience": 2, "workMode": "Remote", "salaryLPA": 13, "postedDate": "2025-12-11" },
    { "jobId": "JOB018", "title": "PHP Developer", "company": "WebSolutions", "location": "Ahmedabad", "experience": 1, "workMode": "Onsite", "salaryLPA": 4.5, "postedDate": "2025-12-02" },
    { "jobId": "JOB019", "title": "SEO Executive", "company": "DigitalBoost", "location": "Delhi", "experience": 1, "workMode": "Remote", "salaryLPA": 4, "postedDate": "2025-12-06" },
    { "jobId": "JOB020", "title": "Content Writer", "company": "WriteNow", "location": "Remote", "experience": 0, "workMode": "Remote", "salaryLPA": 3, "postedDate": "2025-12-09" },

    { "jobId": "JOB021", "title": "Product Manager", "company": "InnovateX", "location": "Bangalore", "experience": 4, "workMode": "Hybrid", "salaryLPA": 18, "postedDate": "2025-12-15" },
    { "jobId": "JOB022", "title": "iOS Developer", "company": "AppleSoft", "location": "Hyderabad", "experience": 2, "workMode": "Onsite", "salaryLPA": 10, "postedDate": "2025-12-08" },
    { "jobId": "JOB023", "title": "Android Developer", "company": "DroidLabs", "location": "Noida", "experience": 2, "workMode": "Hybrid", "salaryLPA": 9, "postedDate": "2025-12-07" },
    { "jobId": "JOB024", "title": "UI/UX Designer", "company": "CreativeStudio", "location": "Mumbai", "experience": 1, "workMode": "Remote", "salaryLPA": 7, "postedDate": "2025-12-10" },
    { "jobId": "JOB025", "title": "Cyber Security Analyst", "company": "SecureIT", "location": "Pune", "experience": 3, "workMode": "Onsite", "salaryLPA": 14, "postedDate": "2025-12-12" },
    { "jobId": "JOB026", "title": "Blockchain Developer", "company": "ChainWorks", "location": "Bangalore", "experience": 2, "workMode": "Remote", "salaryLPA": 16, "postedDate": "2025-12-13" },
    { "jobId": "JOB027", "title": "Game Developer", "company": "PlayZone", "location": "Chennai", "experience": 1, "workMode": "Onsite", "salaryLPA": 6, "postedDate": "2025-12-05" },
    { "jobId": "JOB028", "title": "Technical Support Engineer", "company": "HelpDeskPro", "location": "Indore", "experience": 0, "workMode": "Onsite", "salaryLPA": 3.2, "postedDate": "2025-12-04" },
    { "jobId": "JOB029", "title": "HR Recruiter", "company": "TalentHire", "location": "Delhi", "experience": 1, "workMode": "Hybrid", "salaryLPA": 4.8, "postedDate": "2025-12-06" },
    { "jobId": "JOB030", "title": "Database Administrator", "company": "DataSafe", "location": "Bangalore", "experience": 3, "workMode": "Remote", "salaryLPA": 12, "postedDate": "2025-12-11" },

    { "jobId": "JOB031", "title": "AI Research Intern", "company": "DeepThink", "location": "Bangalore", "experience": 0, "workMode": "Onsite", "salaryLPA": 2.5, "postedDate": "2025-12-01" },
    { "jobId": "JOB032", "title": "Network Engineer", "company": "NetLink", "location": "Nagpur", "experience": 2, "workMode": "Onsite", "salaryLPA": 6.5, "postedDate": "2025-12-03" },
    { "jobId": "JOB033", "title": "Salesforce Developer", "company": "CRMPro", "location": "Hyderabad", "experience": 2, "workMode": "Hybrid", "salaryLPA": 11, "postedDate": "2025-12-09" },
    { "jobId": "JOB034", "title": "Big Data Engineer", "company": "DataLake", "location": "Bangalore", "experience": 3, "workMode": "Remote", "salaryLPA": 17, "postedDate": "2025-12-14" },
    { "jobId": "JOB035", "title": "Automation Tester", "company": "AutoTest", "location": "Pune", "experience": 2, "workMode": "Onsite", "salaryLPA": 7.5, "postedDate": "2025-12-08" },
    { "jobId": "JOB036", "title": "WordPress Developer", "company": "ThemeCraft", "location": "Jaipur", "experience": 1, "workMode": "Remote", "salaryLPA": 5, "postedDate": "2025-12-06" },
    { "jobId": "JOB037", "title": "IT Support Executive", "company": "OfficeIT", "location": "Surat", "experience": 0, "workMode": "Onsite", "salaryLPA": 3, "postedDate": "2025-12-02" },
    { "jobId": "JOB038", "title": "AR/VR Developer", "company": "VirtualX", "location": "Bangalore", "experience": 2, "workMode": "Hybrid", "salaryLPA": 14.5, "postedDate": "2025-12-13" },
    { "jobId": "JOB039", "title": "Tech Lead", "company": "NextGen", "location": "Bangalore", "experience": 6, "workMode": "Onsite", "salaryLPA": 25, "postedDate": "2025-12-15" },
    { "jobId": "JOB040", "title": "Intern Web Developer", "company": "LearnCode", "location": "Remote", "experience": 0, "workMode": "Remote", "salaryLPA": 2, "postedDate": "2025-12-10" }
];



let jobsdata = jobs.map(displayjobs)

function displayjobs(values) {
    return `<tr>
                <td>${values.jobId}</td>
                <td>${values.title}</td>
                <td>${values.company}</td>
                <td>${values.location}</td>
                <td>${values.experience}</td>
                <td>${values.salaryLPA} LPA</td>
                </tr>`
}

document.getElementById("users").innerHTML = jobsdata.join(" ")

function searching() {
    let searchbox = document.getElementById("userjob").value;

    let filterjobs = jobs.filter(function (jobbytitle) {
        return jobbytitle.title.includes(searchbox);
    });
    document.getElementById("users").innerHTML = filterjobs.map(displayjobs).join(" ")
}

function showSubFilter() {
    let mainFilter = document.getElementById("filterjobs").value;
    let subFilter = document.getElementById("subFilter");

    subFilter.style.display = "inline-block";
    subFilter.innerHTML = "";

    if (mainFilter == "1") {
        subFilter.innerHTML = `
            <option value="">Select Location</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Pune">Pune</option>
            <option value="Delhi">Delhi</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Hyderabad">Hyderabad</option>`;
    }
    else if (mainFilter === "2") {
        subFilter.innerHTML = `
            <option value="">Select Experience</option>
            <option value="0">0 Years</option>
            <option value="1">1 Year</option>
            <option value="2">2+ Years</option>
            <option value="3">3+ Years</option>`;
    }

    else {
        subFilter.style.display = "none";
        filterjobs();
    }
}
function filterjobs() {
    let mainFilter = document.getElementById("filterjobs").value;
    let subValue = document.getElementById("subFilter").value;

    let jobsfiltering = jobs.filter(function (userjobs) {
        if (mainFilter === "1") {
            return userjobs.location === subValue
        }
        else if (mainFilter === "2") {
            if (subValue == "0") {
                return userjobs.experience === 0;
            }
            else if (subValue == "1") {
                return userjobs.experience === 1;
            }
            else {
                return userjobs.experience >= Number(subValue);
            }
        }

        else if (mainFilter === "3") {
            return userjobs.workMode === "Remote"
        }

        else if (mainFilter === "4") {
            return userjobs.workMode === "Onsite"
        }

    });
    document.getElementById("users").innerHTML = jobsfiltering.map(displayjobs).join("")
}

function DatePosted() {
    let dateposted = document.getElementById("datePost").value;

    let sortedjobs = jobs.slice()

    if (dateposted == "1") {
        sortedjobs.sort(function (a, b) {
            return new Date(b.postedDate) - new Date(a.postedDate);
        });
    }
    else if (dateposted == "2") {
        sortedjobs.sort(function (a, b) {
            return new Date(a.postedDate) - new Date(b.postedDate);
        });
    }
    document.getElementById("users").innerHTML = sortedjobs.map(displayjobs).join("")

}