
let songs = [

/* BTS */
{
title:"Butter",
artist:"BTS",
category:"bts",
mood:"happy",
link:"https://open.spotify.com/search/Butter%20BTS"
},
{
title:"Dynamite",
artist:"BTS",
category:"bts",
mood:"energy",
link:"https://open.spotify.com/search/Dynamite%20BTS"
},
{
title:"Spring Day",
artist:"BTS",
category:"bts",
mood:"sad",
link:"https://open.spotify.com/search/Spring%20Day%20BTS"
},

/* Lata */
{
title:"Lag Ja Gale",
artist:"Lata Mangeshkar",
category:"lata",
mood:"romantic",
link:"https://open.spotify.com/search/Lag%20Ja%20Gale%20Lata%20Mangeshkar"
},
{
title:"Ajeeb Dastan Hai Yeh",
artist:"Lata Mangeshkar",
category:"lata",
mood:"sad",
link:"https://open.spotify.com/search/Ajeeb%20Dastan%20Hai%20Yeh%20Lata%20Mangeshkar"
},
{
title:"Ek Pyar Ka Nagma Hai",
artist:"Lata Mangeshkar",
category:"lata",
mood:"calm",
link:"https://open.spotify.com/search/Ek%20Pyar%20Ka%20Nagma%20Hai%20Lata%20Mangeshkar"
},

/* Asha */
{
title:"Piya Tu Ab To Aaja",
artist:"Asha Bhosle",
category:"asha",
mood:"energy",
link:"https://open.spotify.com/search/Piya%20Tu%20Ab%20To%20Aaja%20Asha%20Bhosle"
},
{
title:"Dum Maro Dum",
artist:"Asha Bhosle",
category:"asha",
mood:"happy",
link:"https://open.spotify.com/search/Dum%20Maro%20Dum%20Asha%20Bhosle"
},

/* Arijit */
{
title:"Tum Hi Ho",
artist:"Arijit Singh",
category:"arijit",
mood:"sad",
link:"https://open.spotify.com/search/Tum%20Hi%20Ho%20Arijit%20Singh"
},
{
title:"Kesariya",
artist:"Arijit Singh",
category:"arijit",
mood:"romantic",
link:"https://open.spotify.com/search/Kesariya%20Arijit%20Singh"
},
{
title:"Ilahi",
artist:"Arijit Singh",
category:"arijit",
mood:"happy",
link:"https://open.spotify.com/search/Ilahi%20Arijit%20Singh"
}

];

function displaySongs(list){

    let playlist = document.getElementById("playlist");
    playlist.innerHTML = "";

    list.forEach(song => {

        let li = document.createElement("li");

        li.innerHTML = `
            <div class="song">${song.title}</div>
            <div class="artist">${song.artist}</div>
            <div class="mood">Mood: ${song.mood}</div>
        `;

        li.onclick = ()=>{
            window.open(song.link, "_blank");
        };

        playlist.appendChild(li);
    });
}

function filterSongs(category){

    if(category === "all"){
        displaySongs(songs);
    }else{
        let filtered = songs.filter(song => song.category === category);
        displaySongs(filtered);
    }
}

function filterMood(mood){

    let filtered = songs.filter(song => song.mood === mood);
    displaySongs(filtered);
}

function searchSongs(){

    let text = document.getElementById("searchBox").value.toLowerCase();

    let filtered = songs.filter(song =>
        song.title.toLowerCase().includes(text) ||
        song.artist.toLowerCase().includes(text)
    );

    displaySongs(filtered);
}

displaySongs(songs);