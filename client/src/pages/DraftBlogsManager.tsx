import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Edit2, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Blog {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  author: string;
  status: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  createdAt: string;
  updatedAt: string;
}

export default function DraftBlogsManager() {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Partial<Blog>>({});
  const { toast } = useToast();

  const { data: blogs = [], isLoading, refetch } = useQuery({
    queryKey: ["/api/blogs/drafts"],
    queryFn: () => fetch("/api/blogs/drafts").then(r => r.json()),
  });

  const handleSelectBlog = (blog: Blog) => {
    setSelectedBlog(blog);
    setIsEditing(false);
    setEditData({});
  };

  const handleEditClick = () => {
    if (selectedBlog) {
      setEditData(selectedBlog);
      setIsEditing(true);
    }
  };

  const handleSave = async () => {
    if (!selectedBlog) return;

    try {
      const response = await fetch(`/api/blogs/${selectedBlog.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });

      if (!response.ok) throw new Error("Failed to update");

      const updated = await response.json();
      setSelectedBlog(updated);
      setIsEditing(false);
      toast({ description: "Blog updated successfully!" });
      refetch();
    } catch (error) {
      toast({
        description: "Failed to update blog",
        variant: "destructive",
      });
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({});
  };

  if (isLoading) {
    return <div className="p-8 text-center">Loading drafts...</div>;
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Draft Blogs Manager</h1>
          <p className="text-gray-600">Manage your {blogs.length} draft blog posts</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Blog List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Drafts ({blogs.length})</CardTitle>
                <CardDescription>Click to select a blog</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {blogs.map((blog: Blog) => (
                    <button
                      key={blog.id}
                      onClick={() => handleSelectBlog(blog)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        selectedBlog?.id === blog.id
                          ? "bg-primary text-white border-primary"
                          : "border-gray-200 hover:border-primary"
                      }`}
                    >
                      <div className="font-medium text-sm truncate">{blog.title}</div>
                      <div className="text-xs opacity-75 truncate mt-1">{blog.slug}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Blog Details */}
          <div className="lg:col-span-2">
            {!selectedBlog ? (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center py-12">
                  <p className="text-gray-600">Select a draft blog to view details</p>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle>{selectedBlog.title}</CardTitle>
                    <CardDescription className="mt-2">{selectedBlog.slug}</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {selectedBlog.status}
                  </Badge>
                </CardHeader>

                <CardContent className="space-y-4">
                  {!isEditing ? (
                    <>
                      <div>
                        <div className="text-sm font-medium mb-1">Description</div>
                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                          {selectedBlog.description || "No description"}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="font-medium mb-1">Author</div>
                          <p className="text-gray-600">{selectedBlog.author}</p>
                        </div>
                        <div>
                          <div className="font-medium mb-1">Status</div>
                          <p className="text-gray-600">{selectedBlog.status}</p>
                        </div>
                      </div>

                      <div>
                        <div className="text-sm font-medium mb-1">Content</div>
                        <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded max-h-[150px] overflow-y-auto">
                          {selectedBlog.content || "No content added yet"}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="font-medium mb-1">SEO Title</div>
                          <p className="text-gray-600">{selectedBlog.seoTitle || "—"}</p>
                        </div>
                        <div>
                          <div className="font-medium mb-1">SEO Keywords</div>
                          <p className="text-gray-600 truncate">{selectedBlog.seoKeywords || "—"}</p>
                        </div>
                      </div>

                      <Button
                        onClick={handleEditClick}
                        className="w-full mt-6"
                      >
                        <Edit2 className="w-4 h-4 mr-2" />
                        Edit Blog
                      </Button>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="text-sm font-medium">Title</label>
                        <Input
                          value={editData.title || ""}
                          onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">Description</label>
                        <Textarea
                          value={editData.description || ""}
                          onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                          className="mt-1 min-h-[80px]"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">Author</label>
                        <Input
                          value={editData.author || ""}
                          onChange={(e) => setEditData({ ...editData, author: e.target.value })}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">Content</label>
                        <Textarea
                          value={editData.content || ""}
                          onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                          className="mt-1 min-h-[120px]"
                          placeholder="Add your blog content here..."
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">Status</label>
                          <Select
                            value={editData.status || "draft"}
                            onValueChange={(value) => setEditData({ ...editData, status: value })}
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="draft">Draft</SelectItem>
                              <SelectItem value="published">Published</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium">SEO Title</label>
                          <Input
                            value={editData.seoTitle || ""}
                            onChange={(e) => setEditData({ ...editData, seoTitle: e.target.value })}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium">SEO Keywords</label>
                        <Input
                          value={editData.seoKeywords || ""}
                          onChange={(e) => setEditData({ ...editData, seoKeywords: e.target.value })}
                          className="mt-1"
                          placeholder="comma, separated, keywords"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">SEO Description</label>
                        <Textarea
                          value={editData.seoDescription || ""}
                          onChange={(e) => setEditData({ ...editData, seoDescription: e.target.value })}
                          className="mt-1 min-h-[60px]"
                        />
                      </div>

                      <div className="flex gap-2 pt-4">
                        <Button
                          onClick={handleSave}
                          className="flex-1"
                        >
                          <Save className="w-4 h-4 mr-2" />
                          Save Changes
                        </Button>
                        <Button
                          onClick={handleCancel}
                          variant="outline"
                          className="flex-1"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
