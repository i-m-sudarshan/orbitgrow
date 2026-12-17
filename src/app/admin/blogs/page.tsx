"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@lib/supabaseClient";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  Eye,
  EyeOff,
  Search,
  FileText,
  ImageOff,
  Calendar,
  User,
  AlertTriangle,
} from "lucide-react";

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

const AdminBlogs = () => {
  const { user, isAdmin, isLoading } = useAuth();
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  // Authentication Guard
  useEffect(() => {
    if (!isLoading && (!user || !isAdmin)) {
      router.replace("/admin");
    }
  }, [user, isAdmin, isLoading, router]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setIsFetching(true);
    try {
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setBlogs(data || []);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      toast.error("Failed to fetch blogs");
    } finally {
      setIsFetching(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const { error } = await supabase.from("blogs").delete().eq("id", id);

      if (error) throw error;
      toast.success("Blog deleted successfully");
      setShowDeleteConfirm(null);
      fetchBlogs();
    } catch (error) {
      console.error("Error deleting blog:", error);
      toast.error("Failed to delete blog");
    } finally {
      setDeletingId(null);
    }
  };

  const handleTogglePublish = async (blog: Blog) => {
    try {
      const { error } = await supabase
        .from("blogs")
        .update({ published: !blog.published })
        .eq("id", blog.id);

      if (error) throw error;
      toast.success(blog.published ? "Blog unpublished" : "Blog published");
      fetchBlogs();
    } catch (error) {
      console.error("Error updating blog:", error);
      toast.error("Failed to update blog status");
    }
  };

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        !searchQuery ||
        blog.meta_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.author_name?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "published" && blog.published) ||
        (statusFilter === "draft" && !blog.published);

      return matchesSearch && matchesStatus;
    });
  }, [blogs, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = blogs.length;
    const published = blogs.filter((b) => b.published).length;
    const drafts = total - published;
    return { total, published, drafts };
  }, [blogs]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Blog Posts</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your blog content and publications
          </p>
        </div>
        <Button asChild className="shrink-0 group">
          <Link href="/admin/blogs/new">
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </Link>
        </Button>
      </div>

      {/* Stats row */}
      {!isFetching && blogs.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setStatusFilter("all")}
            className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all duration-200 ${
              statusFilter === "all"
                ? "border-primary/30 bg-primary/5 shadow-sm"
                : "border-border bg-card hover:bg-muted/50"
            }`}
          >
            <span className="text-2xl font-bold text-foreground">{stats.total}</span>
            <span className="text-xs text-muted-foreground mt-0.5">Total</span>
          </button>
          <button
            onClick={() => setStatusFilter("published")}
            className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all duration-200 ${
              statusFilter === "published"
                ? "border-emerald-500/30 bg-emerald-500/5 shadow-sm"
                : "border-border bg-card hover:bg-muted/50"
            }`}
          >
            <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {stats.published}
            </span>
            <span className="text-xs text-muted-foreground mt-0.5">Published</span>
          </button>
          <button
            onClick={() => setStatusFilter("draft")}
            className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all duration-200 ${
              statusFilter === "draft"
                ? "border-amber-500/30 bg-amber-500/5 shadow-sm"
                : "border-border bg-card hover:bg-muted/50"
            }`}
          >
            <span className="text-2xl font-bold text-amber-600 dark:text-amber-400">
              {stats.drafts}
            </span>
            <span className="text-xs text-muted-foreground mt-0.5">Drafts</span>
          </button>
        </div>
      )}

      {/* Search */}
      {!isFetching && blogs.length > 0 && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10"
          />
        </div>
      )}

      {/* Blog Table */}
      <Card className="border-border/50 shadow-sm">
        <CardContent className="p-0">
          {isFetching ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">Loading blog posts...</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 px-4">
              <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-5">
                <FileText className="h-8 w-8 text-muted-foreground/50" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1.5">No blog posts yet</h3>
              <p className="text-sm text-muted-foreground text-center max-w-sm mb-6">
                Start creating content for your audience. Your first blog post is just a click away.
              </p>
              <Button asChild>
                <Link href="/admin/blogs/new">
                  <Plus className="w-4 h-4 mr-2" />
                  Create First Post
                </Link>
              </Button>
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <Search className="h-8 w-8 text-muted-foreground/40 mb-3" />
              <p className="text-sm text-muted-foreground">
                No posts match your {searchQuery ? "search" : "filter"}
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("all");
                }}
                className="text-sm text-primary hover:underline mt-2"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[72px]">Image</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead className="hidden md:table-cell">Author</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden sm:table-cell">Date</TableHead>
                  <TableHead className="text-right w-[120px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBlogs.map((blog) => (
                  <TableRow
                    key={blog.id}
                    className="group cursor-pointer"
                    onClick={() => router.push(`/admin/blogs/${blog.id}/edit`)}
                  >
                    <TableCell className="py-3">
                      {blog.image_url ? (
                        <div className="w-14 h-10 rounded-md overflow-hidden ring-1 ring-border">
                          <img
                            src={blog.image_url}
                            alt={blog.meta_title}
                            className="w-full h-full object-cover transition-transform group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <div className="w-14 h-10 bg-muted/50 rounded-md flex items-center justify-center ring-1 ring-border/50">
                          <ImageOff className="h-4 w-4 text-muted-foreground/40" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="min-w-0">
                        <p className="font-medium text-foreground truncate max-w-[280px] group-hover:text-primary transition-colors">
                          {blog.meta_title}
                        </p>
                        {blog.meta_description && (
                          <p className="text-xs text-muted-foreground truncate max-w-[280px] mt-0.5">
                            {blog.meta_description}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell py-3">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <User className="h-3.5 w-3.5" />
                        <span className="truncate max-w-[120px]">
                          {blog.author_name || "Unknown"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTogglePublish(blog);
                        }}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 hover:shadow-sm ${
                          blog.published
                            ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/20 ring-1 ring-emerald-500/20"
                            : "bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20 ring-1 ring-amber-500/20"
                        }`}
                        title={blog.published ? "Click to unpublish" : "Click to publish"}
                      >
                        {blog.published ? (
                          <>
                            <Eye className="w-3 h-3" />
                            Published
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3" />
                            Draft
                          </>
                        )}
                      </button>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell py-3">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(blog.created_at)}
                      </div>
                    </TableCell>
                    <TableCell className="text-right py-3">
                      <div
                        className="flex items-center justify-end gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          asChild
                        >
                          <Link href={`/admin/blogs/${blog.id}/edit`}>
                            <Pencil className="w-3.5 h-3.5" />
                          </Link>
                        </Button>

                        {showDeleteConfirm === blog.id ? (
                          <div className="flex items-center gap-1">
                            <Button
                              variant="destructive"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => handleDelete(blog.id)}
                              disabled={deletingId === blog.id}
                            >
                              {deletingId === blog.id ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <Trash2 className="w-3.5 h-3.5" />
                              )}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 text-xs px-2"
                              onClick={() => setShowDeleteConfirm(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => setShowDeleteConfirm(blog.id)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Results summary */}
      {!isFetching && filteredBlogs.length > 0 && (
        <p className="text-xs text-muted-foreground text-center">
          Showing {filteredBlogs.length} of {blogs.length} post{blogs.length !== 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
};

export default AdminBlogs;
