import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Edit, Trash2, Eye, ExternalLink, Database, Globe } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Page, InsertPage } from '@shared/schema';

export default function DatabaseManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [editingPage, setEditingPage] = useState<Page | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<InsertPage>>({
    title: '',
    slug: '',
    component: '',
    seoTitle: '',
    seoDescription: '',
    seoKeywords: '',
    isActive: true,
    language: 'en'
  });

  const { data: pages = [], isLoading } = useQuery<Page[]>({
    queryKey: ['/api/pages'],
  });

  const createPageMutation = useMutation({
    mutationFn: async (data: InsertPage) => {
      const response = await fetch('/api/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to create page');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/pages'] });
      setIsCreateDialogOpen(false);
      setFormData({
        title: '',
        slug: '',
        component: '',
        seoTitle: '',
        seoDescription: '',
        seoKeywords: '',
        isActive: true,
        language: 'en'
      });
      toast({ title: 'Page created successfully' });
    },
    onError: () => {
      toast({ title: 'Failed to create page', variant: 'destructive' });
    },
  });

  const updatePageMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertPage> }) => {
      const response = await fetch(`/api/pages/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to update page');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/pages'] });
      setEditingPage(null);
      toast({ title: 'Page updated successfully' });
    },
    onError: () => {
      toast({ title: 'Failed to update page', variant: 'destructive' });
    },
  });

  const deletePageMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/pages/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete page');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/pages'] });
      toast({ title: 'Page deleted successfully' });
    },
    onError: () => {
      toast({ title: 'Failed to delete page', variant: 'destructive' });
    },
  });

  const populatePagesMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/pages/populate', {
        method: 'POST',
      });
      if (!response.ok) throw new Error('Failed to populate pages');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/pages'] });
      toast({ title: 'Pages populated successfully' });
    },
    onError: () => {
      toast({ title: 'Failed to populate pages', variant: 'destructive' });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPage) {
      updatePageMutation.mutate({ id: editingPage.id, data: formData });
    } else {
      createPageMutation.mutate(formData as InsertPage);
    }
  };

  const handleEdit = (page: Page) => {
    setEditingPage(page);
    setFormData({
      title: page.title,
      slug: page.slug,
      component: page.component,
      seoTitle: page.seoTitle || '',
      seoDescription: page.seoDescription || '',
      seoKeywords: page.seoKeywords || '',
      isActive: page.isActive || false,
      language: (page.language || 'en') as 'en' | 'ar'
    });
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this page?')) {
      deletePageMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Database className="w-8 h-8 text-purple-600" />
            <h1 className="text-3xl font-bold text-gray-900">Database Manager</h1>
          </div>
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading pages...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Database className="w-8 h-8 text-purple-600" />
            <h1 className="text-3xl font-bold text-gray-900">Database Manager</h1>
            <Badge variant="secondary">{pages.length} pages</Badge>
          </div>
          <div className="flex gap-3">
            {pages.length === 0 && (
              <Button 
                onClick={() => populatePagesMutation.mutate()}
                disabled={populatePagesMutation.isPending}
                variant="outline"
              >
                <Globe className="w-4 h-4 mr-2" />
                {populatePagesMutation.isPending ? 'Populating...' : 'Populate Pages'}
              </Button>
            )}
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Page
                </Button>
              </DialogTrigger>
            </Dialog>
          </div>
        </div>

        {/* Empty State */}
        {pages.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <Database className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Pages Found</h3>
              <p className="text-gray-600 mb-6">Get started by populating the database with your website pages.</p>
              <Button 
                onClick={() => populatePagesMutation.mutate()}
                disabled={populatePagesMutation.isPending}
                size="lg"
              >
                <Globe className="w-4 h-4 mr-2" />
                {populatePagesMutation.isPending ? 'Populating...' : 'Populate Pages'}
              </Button>
            </CardContent>
          </Card>
        ) : (
          /* Pages Grid */
          <div className="grid gap-6">
            {pages.map((page) => (
              <Card key={page.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-lg">{page.title}</CardTitle>
                        <Badge variant={page.isActive ? 'default' : 'secondary'}>
                          {page.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                        <Badge variant="outline">{(page.language || 'en').toUpperCase()}</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Globe className="w-4 h-4" />
                        <code className="bg-gray-100 px-2 py-1 rounded">{page.slug}</code>
                        <span>→</span>
                        <code className="bg-blue-50 px-2 py-1 rounded text-blue-700">{page.component}</code>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(page.slug, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(page)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(page.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <Tabs defaultValue="seo" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="seo">SEO Information</TabsTrigger>
                      <TabsTrigger value="meta">Meta Data</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="seo" className="space-y-4 mt-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700">SEO Title</Label>
                        <p className="text-sm text-gray-900 mt-1 p-3 bg-gray-50 rounded">
                          {page.seoTitle || 'No SEO title set'}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">SEO Description</Label>
                        <p className="text-sm text-gray-900 mt-1 p-3 bg-gray-50 rounded">
                          {page.seoDescription || 'No SEO description set'}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Keywords</Label>
                        <p className="text-sm text-gray-900 mt-1 p-3 bg-gray-50 rounded">
                          {page.seoKeywords || 'No keywords set'}
                        </p>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="meta" className="space-y-4 mt-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <Label className="text-gray-700">Page ID</Label>
                          <p className="text-gray-900 mt-1">{page.id}</p>
                        </div>
                        <div>
                          <Label className="text-gray-700">Language</Label>
                          <p className="text-gray-900 mt-1">{page.language || 'en'}</p>
                        </div>
                        <div>
                          <Label className="text-gray-700">Created</Label>
                          <p className="text-gray-900 mt-1">
                            {page.createdAt ? new Date(page.createdAt).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                        <div>
                          <Label className="text-gray-700">Updated</Label>
                          <p className="text-gray-900 mt-1">
                            {page.updatedAt ? new Date(page.updatedAt).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Create/Edit Dialog */}
        <Dialog open={isCreateDialogOpen || !!editingPage} onOpenChange={(open) => {
          if (!open) {
            setIsCreateDialogOpen(false);
            setEditingPage(null);
          }
        }}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingPage ? 'Edit Page' : 'Create New Page'}
              </DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Page Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="slug">URL Slug</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="/page-url"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="component">Component</Label>
                  <Input
                    id="component"
                    value={formData.component}
                    onChange={(e) => setFormData({ ...formData, component: e.target.value })}
                    placeholder="ComponentName"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="language">Language</Label>
                  <Select
                    value={formData.language || 'en'}
                    onValueChange={(value) => setFormData({ ...formData, language: value as 'en' | 'ar' })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ar">Arabic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            
              <div>
                <Label htmlFor="seoTitle">SEO Title</Label>
                <Input
                  id="seoTitle"
                  value={formData.seoTitle || ''}
                  onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                  placeholder="Optimized title for search engines"
                />
              </div>
              
              <div>
                <Label htmlFor="seoDescription">SEO Description</Label>
                <Textarea
                  id="seoDescription"
                  value={formData.seoDescription || ''}
                  onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
                  placeholder="Brief description for search results"
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="seoKeywords">SEO Keywords</Label>
                <Input
                  id="seoKeywords"
                  value={formData.seoKeywords || ''}
                  onChange={(e) => setFormData({ ...formData, seoKeywords: e.target.value })}
                  placeholder="keyword1, keyword2, keyword3"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={formData.isActive || false}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
                <Label htmlFor="isActive">Active Page</Label>
              </div>
              
              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsCreateDialogOpen(false);
                    setEditingPage(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createPageMutation.isPending || updatePageMutation.isPending}
                >
                  {createPageMutation.isPending || updatePageMutation.isPending
                    ? 'Saving...'
                    : editingPage
                    ? 'Update Page'
                    : 'Create Page'
                  }
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}