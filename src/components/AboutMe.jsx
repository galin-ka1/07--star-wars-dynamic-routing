import React, {useEffect, useState} from 'react';
import {period} from "../utils/constants.js";
import {characters} from "../utils/characters.js";
import {useParams} from "react-router";


const AboutMe = () =>{
    const {heroId} = useParams();
    const [hero, setHero] = useState({});

    useEffect(() => {
        const heroStorage = JSON.parse(localStorage.getItem(heroId));

        if (heroStorage && (Date.now() - heroStorage.time) < period) {
            setHero(heroStorage.payload)
        } else {
            fetch(characters[heroId].url)
                .then(response => response.json())
                .then(data => {
                    setHero(data);
                    const info = {
                        payload: data,
                        time: Date.now()
                    };
                    localStorage.setItem(heroId, JSON.stringify(info));
                })
        }

    }, [heroId])

    return (<div>
        <p>Name: {hero.name}</p>
        <p>Height: {hero.height}</p>
        <p>Birth Year: {hero.birth_year}</p>
        <p>Gender: {hero.gender}</p>
        <p>Mass: {hero.mass}</p>
        <p>Skin color: {hero.skin_color}</p>
        <p>Eye color: {hero.eye_color}</p>
    </div>)
};

export default AboutMe;