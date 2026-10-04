
const jokes = document.querySelector('#jokes');
const button = document.querySelector('button');
 
const addJoke = async() => {
    const jokeText = await getJokes();
    const newLI = document.createElement('li');
    newLI.append(jokeText);
    jokes.append(newLI);
};



const getJokes = async () => {  
    try{

    const config = {
            headers: {
                Accept: 'application/json',
            },
        };
    const res = await axios.get('https://icanhazdadjoke.com/', config);
    return res.data.joke;

    }catch(err){
         return 'No jokes available!';
    }
};

button.addEventListener('click', addJoke);
