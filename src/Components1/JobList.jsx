import React from 'react';
import './JobList.css';

function JobList({ jobs }) {
  if (!jobs || jobs.length === 0) return <p className="no-results">No jobs found.</p>;

  return (
    <div className="job-list">
      {jobs.map((job, index) => (
        <div key={index} className="job-card">
          <h3>{job.position}</h3>
          <p><strong>Company:</strong> {job.company}</p>
          <p><strong>Location:</strong> {job.location}</p>
          <a href={job.url} target="_blank" rel="noopener noreferrer">
            View Job
          </a>
        </div>
      ))}
    </div>
  );
}

export default JobList;
