const grid = document.querySelector(".grid"); /*Se trae este contenido del DOM, porque en esta parte 
es dónde se arrojará la API, es decir los films*/

fetch("https://ghibliapi.vercel.app/films")
.then(response => response.json())
.then(data => {
        console.log(data)
        createFilmPost(data) //Aquí estoy llamando la función antes de crearla, la creo abajo. Se llama function declaration
        });

        const createFilmPost = (data) => {
            let films = "";
            data.forEach(item =>{
                films += `
                
                <div class="film_ghibli">
                <div class="img_container">
                <img class="film_poster"
                src="${item.movie_banner}>
                </div>
                </div>

                `;
            });
            grid.innerHTML = films;
            /*.catch(error => 
                console.error('Error', error));*/
        }

    
