
const jobsContainer = document.getElementById("jobs-container");

fetch("http://localhost:8081/jobs")
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch jobs");
        }
        return response.json();
    })
    .then(jobs => {

        jobsContainer.innerHTML = "";

        if (jobs.length === 0) {
            jobsContainer.innerHTML = "<p>No jobs available.</p>";
            return;
        }

        jobs.forEach(job => {

            const jobCard = document.createElement("div");
            jobCard.className = "job-card";

            jobCard.innerHTML = `
                <h3>${job.tittle}</h3>
                <p>${job.description}</p>
                <p><strong>Company:</strong> ${job.company}</p>
                <p><strong>Salary:</strong> ₹${job.salary}</p>
                <p><strong>Skills:</strong> ${job.skills}</p>
                <button onclick="applyJob(${job.id})">
                    Apply Now
                </button>
            `;

            jobsContainer.appendChild(jobCard);
        });

    })
    .catch(error => {
        console.error(error);
        jobsContainer.innerHTML =
            "<p>Unable to load jobs. Please check the backend.</p>";
    });

function applyJob(jobId) {
    alert("Selected Job ID: " + jobId);
}
