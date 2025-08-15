import React from 'react'
import {Box, Stack, Typography,Button} from '@mui/material'
import HeroBannerImage from '../assets/images/banner.png'


const HeroBanner = () => {
  return (
    <Box sx={{mt:{lg:'212px',xs:'70px'},ml:{sm:'50px'}}} position='relative' p='20px'>
        <Typography color="#FF2625" fontWeight="600" fontSize='26px' mb={3}>
            Fitness Club
        </Typography>
        <Typography fontWeight={700} sx={{fontSize:{lg:'44px',xs:'40px'}}} mb="23px" mt="30px" >
            Work, Sweat<br/>Achieve
        </Typography>
        <Typography fontSize="22px" lineHeight="35px" mb={4}>
            Checkout the most effective exercises
        </Typography>
        <Button variant='contained' color='error' href='#exercises' sx={{backgroundColor:'#ff2625',padding:"10px"}} >Explore Exercises</Button>
        <Typography fontWeight={600} sx={{display:{lg:'block',xs:'none'},opacity:'0.1'}} fontSize='200px' color='#ff2625' >
            Exercise
        </Typography >
        <img src={HeroBannerImage} alt="banner" className="hero-banner-img" />
    </Box>
  )
}

export default HeroBanner