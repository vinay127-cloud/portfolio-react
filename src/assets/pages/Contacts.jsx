import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import Button from '@mui/material/Button';  

function Contacts() {
  return (

      <Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "50px",
    paddingBottom: "100px",
  }}
>
 <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 528,
          height: 578,
         
        },
      }}
    >
  
      <Paper elevation={3}
       >
        <Stack
  direction="column"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "20px",
  }}
>
        <h1>Contact Me</h1>
        <p>Feel free to reach out by filling the form. I'll respond to your concerns ASAP!</p>

       <Stack
  direction="column"
  spacing={2}
  sx={{
     justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: "20px",

  }}
>
          <TextField id="outlined-basic" label="name" variant="outlined"  />
        <TextField id="outlined-basic" label="email" variant="outlined" />
        <TextareaAutosize
  aria-label="minimum height"
  minRows={3}
  placeholder="message"
  style={{ width: 500 , height:80}}
/>

 <Button variant="contained">SEND</Button>
</Stack>

       
</Stack>
       </Paper>
    </Box>
</Stack>

 
  )
}

export default Contacts
