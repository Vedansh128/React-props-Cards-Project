import React from 'react'
import Card from './assets/components/Card'
import User from './assets/components/user'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://imgs.search.brave.com/tqh6eB74W77Nf0vLHM0-gyv5ec2Dq03lFHQhS-N1rBI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/aWNvbnMtcG5nLmZs/YXRpY29uLmNvbS8x/MjgvMTU0NjUvMTU0/NjU2NzkucG5n",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    payPerHour: 45,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/G4fmcAaAootV6KfWEAS-LTVIEyfMC0tB3CXP9PU45Zs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAyMi8w/OS8xOC8xOC80MC9h/cHBsZS1sb2dvLTc0/NjM3OTVfNjQwLnBu/Zw",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: 60,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sEVAqcZOgcVNA49r860w7_t35uDx0l9vcWK6KghGnV4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/MWZhZTJkMzk1ZTZj/YTAwMDQ3YjRmMTIu/cG5n",
    companyName: "Meta",
    datePosted: "10 days ago",
    post: "Frontend Engineer",
    tag1: "Part-time",
    tag2: "Junior Level",
    payPerHour: 40,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/1NFbsOFCrA3vV0QPdcyIcHzZAQUOxX07MojPIhtKlYs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9pY29u/cy1zYW1wbGUtcHNv/c3Qtc2V0dGluZy00/Mjg2NTEwOTEuanBn",
    companyName: "Amazon",
    datePosted: "10 weeks ago",
    post: "Cloud Support Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    payPerHour: 42,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/ruLHTGN9H6dsJ1T7enQdh4ZdowB8bYedsx2o5GiafoE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/Mjk3NjQ3YzdlYzc2/YjgyZmIyMWZjZTMu/cG5n",
    companyName: "Netflix",
    datePosted: "3 weeks ago",
    post: "Backend Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: 75,
    location: "Remote"
  },
  {
    brandLogo: "https://imgs.search.brave.com/urbdhQtWWYMqIz-xaeeL5tWbucWrpPsbuFwD0xEJmLk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZnJlZXBuZ2xvZ29z/LmNvbS91cGxvYWRz/L21pY3Jvc29mdC1s/b2dvLXNtYWxsLTI5/LnBuZw",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Data Analyst",
    tag1: "Full-time",
    tag2: "Junior Level",
    payPerHour: 38,
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/I7kw_gn9hga0olnmNCs8-Yq1P57RZGPAXTC78mwdvhU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzgv/MDEyLzQ3MC9zbWFs/bC9iYW5na29rLXRo/YWlsYW5kLWp1bHkt/MTktMjAyMy10ZXNs/YS1sb2dvLXNpZ24t/dGVzbGEtaW5jLWlz/LWFuLWFtZXJpY2Fu/LW11bHRpbmF0aW9u/YWwtYXV0b21vdGl2/ZS1hbmQtY2xlYW4t/ZW5lcmd5LWNvbXBh/bnktdGhhdC13YXMt/Zm91bmRlZC1pbi1q/dWx5LTEtMjAwMy1m/cmVlLXBob3RvLmpw/Zw",
    companyName: "Tesla",
    datePosted: "4 weeks ago",
    post: "Software Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    payPerHour: 55,
    location: "Pune, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/oIyxiXYOnmTI-MBuTHHwgBIg0Aes3nxYLZ3a_ag2AoE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy81/LzUxL0lCTV9sb2dv/LnN2Zw",
    companyName: "IBM",
    datePosted: "6 days ago",
    post: "AI Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: 65,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/ifGAWLasRaIDDWjDlwp3FMWijfSioCMzxA5dFKEAsXE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/cG5nbWFydC5jb20v/ZmlsZXMvMjMvT3Jh/Y2xlLUxvZ28tUE5H/LUZpbGUucG5n",
    companyName: "Oracle",
    datePosted: "8 weeks ago",
    post: "Database Administrator",
    tag1: "Part-time",
    tag2: "Mid Level",
    payPerHour: 48,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/Kwi-hSPWAXdqCm1mHOuascGqCyiA7oWtTDRxRRlT8eI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hbGx1/dmlhcGxhdGZvcm0u/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDE4LzEyL2xvZ29f/c2FsZXNmb3JjZS5w/bmc",
    companyName: "Salesforce",
    datePosted: "12 days ago",
    post: "DevOps Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: 70,
    location: "Remote"
  }
];

  return (
    <div className='parent'>
    {jobOpenings.map(function(elem,idx){

        return <div key={idx}>
        <Card  company={elem.companyName} post={elem.post} brandLogo={elem.brandLogo} payPerHour={elem.payPerHour} location={elem.location} datePosted={elem.datePosted} tag1={elem.tag1} tag2={elem.tag2} />
        </div>
    })}
      
    </div>
  )
}

export default App


