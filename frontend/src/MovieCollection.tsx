import movieFile from "./MovieDataSample.json"

const movieInfo = movieFile.MovieDataSample;

function MovieCollection () {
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
                {movieInfo.map((m) => (
                    <tr>
                        <td>{m.Title}</td>
                        <td>{m.Year}</td>
                        <td>{m.Director}</td>
                        <td>{m.Rating}</td>
                        <td>{m.Category}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        </>
    );
}

export default MovieCollection;