import React from 'react'
import Stack from '@mui/material/Stack';  
import ProjectCard from '../components/ProjectCard';


function Projects() {
  return (
    <div>
             <Stack
  direction="column"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "20px",
  }}
>
     <h1>Projects</h1>
      <p>Here are some of my projects</p>

      <Stack
  direction="row"
  spacing={10}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "20px",
  }}
>
<ProjectCard title="Calculator" description="This is a simple calculator project done using js"  link="https://calculator-git-master-vinay127-clouds-projects.vercel.app" image="https://repository-images.githubusercontent.com/339268931/54d9dd80-73ae-11eb-81a0-cd36264018e6"/>
<ProjectCard title="Bank App" description="This is a simple bankapp project done using js"  link="https://bank-app-git-master-vinay127-clouds-projects.vercel.app" image="https://camo.githubusercontent.com/1b2f88326441edaaa611ccae96e6a9d97cbaf1d090fad63fd46e633c0c67e91f/68747470733a2f2f64726976652e676f6f676c652e636f6d2f75633f6578706f72743d766965772669643d31306e4a51384e4c31475a697173775a575163467a597153706e55696754704243"/>
<ProjectCard title="AJAX" description="This is a simple AJAX project done using js"  link="https://ajax-git-master-vinay127-clouds-projects.vercel.app" image="https://i.ytimg.com/vi/vNOjD4C351I/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBlDtyjKDORxRKj18o8B80RX05lJA"/>

</Stack>
      <Stack
  direction="row"
  spacing={10}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "20px",
  }}
>
  <ProjectCard title="Car Data" description="This is a simple data displaying project done using js"  link="https://car-data-git-master-vinay127-clouds-projects.vercel.app" image="https://1000projects.org/wp-content/uploads/2018/03/Vehicle-Management-System-Output-Screens.png"/>
<ProjectCard title="Calculator" description="This is a simple calculator project done using js"  link="https://calculator-git-master-vinay127-clouds-projects.vercel.app" image="https://repository-images.githubusercontent.com/339268931/54d9dd80-73ae-11eb-81a0-cd36264018e6"/>
<ProjectCard title="To Do List" description="This is a simple To Do List project done using js"  link="https://to-do-list-git-master-vinay127-clouds-projects.vercel.app" image="https://codingartistweb.com/wp-content/uploads/2021/02/To-Do-list-small-01.png"/>

</Stack>

</Stack>
   
    </div>
  )
}

export default Projects

