"use client";

import React, { useEffect, useState } from 'react';
import HomeCategories from '@/components/HomeCatrgories';
import ChoseMe from '@/components/ChoseMe';
import Categories from '@/components/Categories';
import Classes from '@/components/Classes';
import AboutHero from '@/components/AboutHero';
import Profile from '@/components/shared/Profile';
import SocialContact from '@/components/shared/SocialContact';
import ProjectDetails from '@/components/shared/ProjectDetails';
import HomeHero from '@/components/shared/HomeHero';



const Page = () => {

    // COUNT-UP ANIMATION
    
    return (
        <div className='bg-[#E3EDF4] '>
            <div>
                <HomeHero></HomeHero>
                <AboutHero></AboutHero>
                 <HomeCategories></HomeCategories>
                 <ChoseMe></ChoseMe>
                 <Categories></Categories>
                 <Classes></Classes>
                 <Profile></Profile>
                 <SocialContact></SocialContact>
                 <ProjectDetails></ProjectDetails>
            </div>

        </div>
    );
};

export default Page;
