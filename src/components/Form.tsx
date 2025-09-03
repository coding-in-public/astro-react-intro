import toast, { Toaster } from "react-hot-toast";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "./ui/button";
import { actions } from "astro:actions";
import type { CollectionEntry } from "astro:content";
import type { GetImageResult } from "astro";

const Form = ({
  posts,
  img,
}: {
  posts: CollectionEntry<"blog">[];
  img: GetImageResult;
}) => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const formToast = toast.loading("Sending email...");
    const { data, error } = await actions.sendEmail(formData);
    if (error) {
      return toast.error(error.message, {
        id: formToast,
      });
    }
    toast.success(data, {
      id: formToast,
    });
  };

  return (
    <Card className="max-w-xl w-full">
      <CardHeader>
        <CardTitle>Send me a blog post</CardTitle>
        <img
          src={img.src}
          alt={img.attributes.alt}
          width={img.attributes.width}
          height={img.attributes.height}
          loading="lazy"
          decoding="async"
          fetchPriority="auto"
        />
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <Select name="id" required>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a post" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Select a post</SelectLabel>
                {posts.map((post) => (
                  <SelectItem key={post.id} value={post.id}>
                    {post.data.title}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button type="submit">Send</Button>
        </form>
        <Toaster />
      </CardContent>
    </Card>
  );
};
export default Form;
