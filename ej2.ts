// Enum para representar los géneros posibles de las películas.
// Se usan valores de tipo string para que al imprimir salga el texto legible.
enum GeneroPelicula {
    Accion = 'Acción',
    Comedia = 'Comedia',
    Drama = 'Drama',
    Terror = 'Terror',
    CienciaFiccion = 'Ciencia ficción',
  }
  
  // Enum para representar el país de origen de la película.  
  enum PaisPelicula {
    EEUU = 'Estados Unidos',
    Mexico = 'México',
    Espana = 'España',
    Francia = 'Francia',
    Japon = 'Japón',
  }
  
  // Interface que define la estructura de un objeto Pelicula.
  // Cualquier película debe tener título, género y país con estos tipos.
  interface Pelicula {
    titulo: string;
    genero: GeneroPelicula;
    pais: PaisPelicula;
  }
  
  // Arreglo (lista) de películas que cumplen con la interface Pelicula.
  // Aquí se instancian algunas películas de ejemplo usando los enums.
  const peliculas: Pelicula[] = [
    { 
      titulo: 'Pelicula 1',
      genero: GeneroPelicula.Accion,
      pais: PaisPelicula.EEUU,
    },
    { 
      titulo: 'Pelicula 2',
      genero: GeneroPelicula.Comedia,
      pais: PaisPelicula.Mexico,
    },
  ];
  
  // Recorre el arreglo de películas y muestra los datos en la consola.
  // Por cada película imprime un separador y luego sus propiedades.
  peliculas.forEach((p) => {    
    console.log(`Título: ${p.titulo}`);  // Muestra el título de la película.
    console.log(`Género: ${p.genero}`);  // Muestra el género (valor del enum).
    console.log(`País:   ${p.pais}`);    // Muestra el país (valor del enum).
  });