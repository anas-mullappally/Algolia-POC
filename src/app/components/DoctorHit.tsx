import { Highlight } from 'react-instantsearch';

function DoctorHit({ hit }: { hit: any }) {
  return (
    <div className="border p-4 rounded-lg shadow-md flex gap-4 mb-2">
      {/* Optional doctor image */}
      {hit.image_url && (
        <img
          src={hit.image_url}
          alt={hit.doc_name}
          className="w-24 h-24 object-cover rounded-full"
        />
      )}

      {/* Doctor Details */}
      <div className="flex-1">
        <h2 className="font-bold text-lg mb-1">
          <Highlight attribute="doc_name" hit={hit} />
        </h2>

        <p className="text-sm text-gray-500 mb-1">
          <span className="font-semibold">Specialty:</span>{' '}
          <Highlight attribute="SpecDesc" hit={hit} />
        </p>

        <p className="text-sm text-gray-500 mb-1">
          <span className="font-semibold">Experience:</span> {hit.experience} years
        </p>

        <p className="text-sm text-gray-500 mb-1">
          <span className="font-semibold">Qualification:</span> {hit.qualification}
        </p>

        {hit.awards_achievements && (
          <p className="text-sm text-gray-500 mb-1">
            <span className="font-semibold">Awards:</span> {hit.awards_achievements}
          </p>
        )}

        {hit.field_expertise && (
          <p className="text-sm text-gray-500 mb-1">
            <span className="font-semibold">Expertise:</span> {hit.field_expertise}
          </p>
        )}
      </div>
    </div>
  );
}

export default DoctorHit;
