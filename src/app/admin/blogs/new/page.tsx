"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { toast } from "sonner";
import {
  ArrowLeft,
  Loader2,
  Save,
  Upload,
  X,
  ImageIcon,
  FileText,
  Settings,
  Eye,
  EyeOff,
} from "lucide-react";
import dynamic from "next/dynamic";

const RichTextEditor = dynamic(() => import("@/components/RichTextEditor"), {
  ssr: false,
  loading: () => (
    <div className="rounded-lg border border-border bg-muted/30 flex items-center justify-center min-h-[320px]">
      <div className="flex flex-col items-center gap-2">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        <span className="text-xs text-muted-foreground">Loading editor...</span>
      </div>
    </div>
  ),
});

interface Blog {
  id: string;
  meta_title: string;
  meta_description: string | null;
  content: string | null;
  image_url: string | null;
  author_name: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

const AdminBlogEdit = () => {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const { user, isAdmin, isLoading } = useAuth();
  const isEdit = Boolean(id);

  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [published, setPublished] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoadingBlog, setIsLoadingBlog] = useState(isEdit);
  const [isDirty, setIsDirty] = useState(false);

  // Authentication Guard
  useEffect(() => {
    if (!isLoading && (!user || !isAdmin)) {
      router.replace("/admin");
    }
  }, [user, isAdmin, isLoading, router]);

  // Fetch blog only on edit route; keep create page from ever staying in "loading blog" state
  useEffect(() => {
    if (!isEdit || !id) {
      setIsLoadingBlog(false);
      return;
    }

    let cancelled = false;

    const fetchBlog = async () => {
      setIsLoadingBlog(true);
      try {
        const { data, error } = await supabase
          .from("blogs")
          .select("*")
          .eq("id", id)
          .maybeSingle();

        if (error) throw error;
        if (!data) {
          if (!cancelled) toast.error("Blog not found");
          if (!cancelled) router.push("/admin/blogs");
          return;
        }

        const blog = data as Blog;
        if (cancelled) return;
        setMetaTitle(blog.meta_title);
        setMetaDescription(blog.meta_description || "");
        setContent(blog.content || "");
        setImageUrl(blog.image_url || "");
        setAuthorName(blog.author_name || "");
        setPublished(blog.published);
      } catch (error) {
        console.error("Error fetching blog:", error);
        if (!cancelled) toast.error("Failed to load blog");
        if (!cancelled) router.push("/admin/blogs");
      } finally {
        if (!cancelled) setIsLoadingBlog(false);
      }
    };

    void fetchBlog();
    return () => {
      cancelled = true;
    };
  }, [id, isEdit, router]);

  // Track dirty state for unsaved changes warning
  useEffect(() => {
    if (!isLoadingBlog) {
      setIsDirty(true);
    }
  }, [metaTitle, metaDescription, content, imageUrl, authorName, published]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB");
      return;
    }

    setIsUploading(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("blog-images")
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("blog-images").getPublicUrl(fileName);

      setImageUrl(publicUrl);
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error("Failed to upload image");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setImageUrl("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!metaTitle.trim()) {
      toast.error("Meta title is required");
      return;
    }

    setIsSubmitting(true);
    try {
      const blogData = {
        meta_title: metaTitle.trim(),
        meta_description: metaDescription.trim() || null,
        content: content.trim() || null,
        image_url: imageUrl.trim() || null,
        author_name: authorName.trim() || null,
        published,
      };

      if (isEdit && id) {
        const { error } = await supabase
          .from("blogs")
          .update(blogData)
          .eq("id", id);

        if (error) throw error;
        toast.success("Blog updated successfully");
      } else {
        const { error } = await supabase.from("blogs").insert(blogData);

        if (error) throw error;
        toast.success("Blog created successfully");
      }
      setIsDirty(false);
      router.push("/admin/blogs");
    } catch (error) {
      console.error("Error saving blog:", error);
      toast.error("Failed to save blog");
    } finally {
      setIsSubmitting(false);
    }
  };

  const titleCharCount = metaTitle.length;
  const descCharCount = metaDescription.length;

  if (isLoading || !user || !isAdmin) return null;

  if (isLoadingBlog) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading blog post...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 shrink-0"
            asChild
          >
            <Link href="/admin/blogs">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {isEdit ? "Edit Blog Post" : "Create New Post"}
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {isEdit
                ? "Update your blog post details and content"
                : "Fill in the details to publish a new blog post"}
            </p>
          </div>
        </div>

        {/* Publish status indicator */}
        <div
          className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
            published
              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 ring-1 ring-emerald-500/20"
              : "bg-amber-500/10 text-amber-700 dark:text-amber-400 ring-1 ring-amber-500/20"
          }`}
        >
          {published ? (
            <>
              <Eye className="w-3.5 h-3.5" />
              Published
            </>
          ) : (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              Draft
            </>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* SEO / Meta section */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4 text-muted-foreground" />
              <CardTitle className="text-base">SEO & Meta</CardTitle>
            </div>
            <CardDescription>
              Optimize your post for search engines
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="metaTitle" className="text-sm font-medium">
                  Title <span className="text-destructive">*</span>
                </Label>
                <span
                  className={`text-xs ${
                    titleCharCount > 60
                      ? "text-amber-500"
                      : "text-muted-foreground"
                  }`}
                >
                  {titleCharCount}/60
                </span>
              </div>
              <Input
                id="metaTitle"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Enter a compelling blog title"
                className="h-11"
                required
                autoFocus={!isEdit}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="metaDescription"
                  className="text-sm font-medium"
                >
                  Meta Description
                </Label>
                <span
                  className={`text-xs ${
                    descCharCount > 160
                      ? "text-amber-500"
                      : "text-muted-foreground"
                  }`}
                >
                  {descCharCount}/160
                </span>
              </div>
              <Textarea
                id="metaDescription"
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Write a brief summary for search engines (recommended: 120-160 characters)"
                rows={2}
                className="resize-none"
              />
            </div>

            <div className="space-y-2 flex flex-col">
              <Label htmlFor="authorName" className="text-sm font-medium">
                Author
              </Label>
              <Input
                id="authorName"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Jane Doe"
                className="h-11 max-w-sm"
              />
            </div>
          </CardContent>
        </Card>

        {/* Content section */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <CardTitle className="text-base">Content</CardTitle>
            </div>
            <CardDescription>
              Write your blog post using the rich text editor
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RichTextEditor
              value={content}
              onChange={setContent}
              placeholder="Start writing your blog post..."
              minHeight="360px"
            />
          </CardContent>
        </Card>

        {/* Image section */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4 text-muted-foreground" />
              <CardTitle className="text-base">Featured Image</CardTitle>
            </div>
            <CardDescription>
              Upload a cover image for your blog post (max 5MB)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {imageUrl ? (
              <div className="group relative  rounded-lg overflow-hidden ring-1 ring-border max-w-md">
                <img
                  src={imageUrl}
                  alt="Blog cover preview"
                  className="w-full h-48 object-cover z-10"
                />
                <div className="absolute z-50 inset-0 bg-black/50 opacity-100 transition-opacity flex items-center justify-center">
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={handleRemoveImage}
                    className="shadow-lg z-50"
                  >
                    <X className="h-4 w-4 mr-1.5" />
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <label
                htmlFor="image-upload"
                className={`flex flex-col items-center justify-center  w-full max-w-md h-40 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-200 ${
                  isUploading
                    ? "border-primary/30 bg-primary/5"
                    : "border-border hover:border-primary/40 hover:bg-muted/30"
                }`}
              >
                {isUploading ? (
                  <div className="flex flex-col items-center gap-2 pt-6">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground">
                      Uploading...
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground pt-6">
                    <Upload className="h-8 w-8 text-muted-foreground/50" />
                    <div className="text-center">
                      <span className="text-sm font-medium text-foreground">
                        Click to upload
                      </span>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        PNG, JPG, GIF, or WebP
                      </p>
                    </div>
                  </div>
                )}
                <Input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isUploading}
                  className="hidden"
                />
              </label>
            )}
          </CardContent>
        </Card>

        {/* Publishing & Actions */}
        <Card className="border-border/50 shadow-sm">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <Switch
                  id="published"
                  checked={published}
                  onCheckedChange={setPublished}
                  className="rounded-full border-0"
                />
                <Label
                  htmlFor="published"
                  className="flex flex-col cursor-pointer"
                >
                  <span className="text-sm font-medium">
                    {published ? "Published" : "Draft"}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {published
                      ? "This post is visible to everyone"
                      : "This post is hidden from the public"}
                  </span>
                </Label>
              </div>

              <div className="flex items-center gap-3">
                <Button type="button" variant="outline" asChild>
                  <Link href="/admin/blogs">Cancel</Link>
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-w-[140px]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      {isEdit ? "Update Post" : "Publish Post"}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default AdminBlogEdit;
