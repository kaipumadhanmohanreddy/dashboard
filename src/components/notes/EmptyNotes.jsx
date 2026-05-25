import {
  StickyNote,
} from "lucide-react";

const EmptyNotes = () => {
  return (
    <div
      className="
        bg-white
        dark:bg-gray-900

        border
        border-dashed
        border-gray-300
        dark:border-gray-700

        rounded-3xl

        p-12

        text-center
      "
    >
      <div
        className="
          flex
          justify-center
        "
      >
        <div
          className="
            w-20
            h-20

            rounded-full

            bg-yellow-100
            dark:bg-yellow-900/30

            flex
            items-center
            justify-center
          "
        >
          <StickyNote
            size={36}
            className="
              text-yellow-600
            "
          />
        </div>
      </div>

      <h2
        className="
          mt-6

          text-2xl
          font-bold

          text-gray-900
          dark:text-white
        "
      >
        No Notes Found
      </h2>

      <p
        className="
          mt-3

          text-gray-500
          dark:text-gray-400
        "
      >
        Create your first note to save
        ideas and productivity insights.
      </p>
    </div>
  );
};

export default EmptyNotes;