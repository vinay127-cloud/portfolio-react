import React from 'react'
import Box from '@mui/material/Box';
import './Home.css'
import Stack from '@mui/material/Stack';  
import Button from '@mui/material/Button';  
import { Link } from 'react-router-dom';





function Home() {
  return (
    <div>
     <Box id='bg1'>
      <Stack
  direction="column"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "20%",
  }}
>
<h1>hi I'm Vinay Sunil</h1>
<p>A passionate web developer speacializing in ME(A)RN.I enjoy building beautiful and user friendly websites</p>
<div>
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
 
</div>
</Stack>


     </Box>
    </div>
  )
}

export default Home
