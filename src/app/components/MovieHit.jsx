import { Highlight } from 'react-instantsearch';

function MovieHit({ hit }) {
  return (
    <div className="border p-4 rounded-lg shadow-md flex gap-4">
      {/* Movie Poster */}
      {hit.poster_path && (
        <img
          src={hit.poster_path}
          alt={hit.title}
          className="w-24 h-36 object-cover rounded"
        />
      )}

      {/* Movie Details */}
      <div className="flex-1">
        <h2 className="font-bold text-lg mb-1">
          <Highlight attribute="title" hit={hit} />
        </h2>
        <p className="text-sm text-gray-500 mb-2">Release Date: {hit.release_date}</p>
        <p className="text-gray-700 text-sm line-clamp-3">{hit.overview}</p>
      </div>
    </div>
  );
}

export default MovieHit;

