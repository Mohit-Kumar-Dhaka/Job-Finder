import './App.css';
import { useState, useEffect } from 'react';
import Navbar from './Components1/Navbar';
import SearchBar from './Components1/SearchBar';
import JobList from './Components1/JobList';
import axios from 'axios';

function App() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);

  useEffect(() => {
    axios
      .get('https://remoteok.com/api') 
      .then(res => {
        const jobData = res.data.slice(1); 
        setJobs(jobData);
        setFilteredJobs(jobData);
      })
      .catch(err => console.error('Error fetching jobs:', err));
  }, []);

  const handleSearch = (query) => {
    const filtered = jobs.filter(job =>
      job?.position?.toLowerCase().includes(query.toLowerCase()) ||
      job?.company?.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredJobs(filtered);
  };

  return (
    <div className="App">
      <Navbar />
      <SearchBar onSearch={handleSearch} />
      <JobList jobs={filteredJobs} />
    </div>
  );
}

export default App;
