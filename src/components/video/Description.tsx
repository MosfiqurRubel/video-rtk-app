import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDeleteVideoMutation } from "@/features/api/apiSlice";
import { Pencil, Trash } from "lucide-react";
import Heading from "@/components/ui/Heading";
import NavLink from "@/components/ui/NavLink";
import Button from "@/components/ui/Button";
import Error from "@/components/ui/Error";
import type { Video } from "@/types/video";

interface DescriptionProps {
  video: Video;
}

const Description = ({ video }: DescriptionProps): JSX.Element => {
  const { id, title, description, date } = video;

  const navigate = useNavigate();

  const [deleteVideo, { isLoading, isSuccess, isError }] =
    useDeleteVideoMutation();

  useEffect(() => {
    if (isSuccess) {
      navigate("/");
    }
  }, [isSuccess, navigate]);

  const handleDelete = (): void => {
    deleteVideo(id);
  };

  return (
    <div>
      <Heading level={5} text={title} className="tracking-tight" />

      <div className="pb-4 flex items-center justify-between border-b">
        <Heading
          level={6}
          fontWeight="normal"
          text={`Uploaded on ${date}`}
          className="text-slate-600 leading-6"
        />

        <div className="flex gap-6">
          <NavLink to={`/videos/edit/${id}`} icon={Pencil} label="Edit" />

          {/* <Button
            size="auto"
            iconSize={16}
            variant="custom"
            text="Delete"
            icon={Trash}
            className="bg-transparent text-foreground hover:text-danger-600 text-[14px]"
            onClick={handleDelete}
          /> */}

          <button>
            <Trash />
          </button>
        </div>
      </div>

      <div className="mt-4 text-sm text-secondary-400">{description}</div>

      {!isLoading && isError && <Error />}
    </div>
  );
};

export default Description;
