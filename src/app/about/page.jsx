import AboutHero from '@/components/AboutHero';
import AboutPage from '@/components/AboutPage';
import Classes from '@/components/Classes';
import Slide from '@/components/Slide';
import React from 'react';

const page = () => {
    return (
        <div>
            <div>
                <AboutHero></AboutHero>
                <AboutPage></AboutPage>
                <Classes></Classes>
                <Slide></Slide>
            </div>
        </div>
    );
};

export default page;