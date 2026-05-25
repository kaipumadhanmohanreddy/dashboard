import {
  Pin,
  Trash2,
  Pencil,
} from "lucide-react";

const NoteCard = ({
  note,
  onDelete,
  onPin,
}) => {
  return (
    <div
      className={`
        relative

        rounded-3xl

        p-6

        shadow-sm

        transition-all
        hover:-translate-y-1
        hover:shadow-xl

        border

        ${
          note.pinned
            ? `
              bg-yellow-50
              dark:bg-yellow-900/20

              border-yellow-200
              dark:border-yellow-700
            `
            : `
              bg-white
              dark:bg-gray-900

              border-gray-200
              dark:border-gray-800
            `
        }
      `}
    >
      {/* Pin */}
      {note.pinned && (
        <div
          className="
            absolute
            top-5
            right-5
          "
        >
          <Pin
            size={18}
            className="
              text-yellow-500
              fill-yellow-500
            "
          />
        </div>
      )}

      {/* Title */}
      <h2
        className="
          text-2xl
          font-bold

          text-gray-900
          dark:text-white
        "
      >
        {note.title}
      </h2>

      {/* Content */}
      <p
        className="
          mt-5

          leading-relaxed

          text-gray-600
          dark:text-gray-300
        "
      >
        {note.content}
      </p>

      {/* Footer */}
      <div
        className="
          mt-10

          flex
          items-center
          justify-between
        "
      >
        {/* Date */}
        <p
          className="
            text-sm

            text-gray-500
          "
        >
          {note.createdAt}
        </p>

        {/* Actions */}
        <div
          className="
            flex
            items-center
            gap-2
          "
        >
          <button
            onClick={() =>
              onPin(note.id)
            }
            className="
              w-10
              h-10

              rounded-xl

              bg-yellow-100
              text-yellow-600

              flex
              items-center
              justify-center
            "
          >
            <Pin size={18} />
          </button>

          <button
            className="
              w-10
              h-10

              rounded-xl

              bg-blue-100
              text-blue-600

              flex
              items-center
              justify-center
            "
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={() =>
              onDelete(note.id)
            }
            className="
              w-10
              h-10

              rounded-xl

              bg-red-100
              text-red-600

              flex
              items-center
              justify-center
            "
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;