
import React from 'react'
import Stack from '@mui/material/Stack';
import './About.css'
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div>
    <section id='bg2'>
      <Stack
  direction="column"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "8%",
  }}
>
  <h1 id='txt1'>About Me</h1>
<div>
  
      <p id='txt1'>I am a web developer with a passion for creating beautiful and user-friendly websites. I specialize in the ME(A)RN stack and enjoy building projects that solve real-world problems.</p>
      <p id='txt1'>In my free time, I like to explore new technologies, contribute to open-source projects, and improve my skills through continuous learning.</p>
      <p id='txt1'>Feel free to reach out if you'd like to collaborate or learn more about my work!</p>

</div>
       <Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "20px",
  }}
>
<Link to={'/projects'} > <Button variant="outlined">My Projects</Button></Link>

<Link to={'/contacts'} > <Button variant="contained">Contact Me</Button></Link>
</Stack>
</Stack>
      
    </section>
    </div>
  )
}

export default About
