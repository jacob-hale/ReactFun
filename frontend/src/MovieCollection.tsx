import movieFile from './MovieDataSample.json';
import { useState } from 'react';
const movieInfo = movieFile.MovieDataSample;

function MovieCollection() {
  const [listOMovies, setListoMovies] = useState(movieInfo);

  const addMovie = () => {
    setListoMovies([
      ...movieInfo,
      {
        "MovieId": 3,
        Category: 'Action/Adventure',
        Title: 'Batman Returns',
        Year: 1992,
        Director: 'Time Burton',
        Rating: 'PG-13',
      },
    ]);
  };

  return (
    <>
      <table>
        <thead>
          <tr>
            <td>Title</td>
            <td>Year</td>
            <td>Director</td>
            <td>Rating</td>
            <td>Category</td>
          </tr>
        </thead>
        <tbody>
          {listOMovies.map((m) => (
            <tr key={m.MovieId}>
              <td>{m.Title}</td>
              <td>{m.Year}</td>
              <td>{m.Director}</td>
              <td>{m.Rating}</td>
              <td>{m.Category}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <br />
      <br />

      <button onClick={addMovie}>Add Movie</button>
    </>
  );
}

export default MovieCollection;
