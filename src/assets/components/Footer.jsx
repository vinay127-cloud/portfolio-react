import React from 'react'
import CopyrightIcon from '@mui/icons-material/Copyright';
import Stack from '@mui/material/Stack';  
function Footer() {
  return (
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
      <CopyrightIcon/> <p>2025 Vinay Sunil. All rights reserved.</p>
</Stack>
    </div>
  )
}

export default Footer
