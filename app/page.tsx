'use client'

import { useState } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Loader2, Copy, Download, Check, Send, Mail, Share2, AlertCircle, TrendingUp, FileText, Image, RefreshCw } from 'lucide-react'

const MARKETING_COORDINATOR_ID = '698c31f4ce4151175c186786'

interface MarketingCopyData {
  copy: string
  subject_line: string
  hashtags: string[]
  call_to_action: string
}

interface SEOAnalysisData {
  seo_score: string
  readability_score: string
  keyword_recommendations: string[]
  optimization_suggestions: string[]
}

interface VisualAssetsData {
  description: string
  asset_type: string
}

interface MarketingResponse {
  content_type: string
  platform: string
  marketing_copy: MarketingCopyData
  seo_analysis: SEOAnalysisData
  visual_assets: VisualAssetsData
  campaign_readiness: string
  next_steps: string[]
}

interface ArtifactFile {
  file_url: string
  name: string
  format_type: string
  artifact_id?: string
}

function ContentTypeCard({ icon: Icon, title, description, selected, onClick }: any) {
  return (
    <Card
      className={`cursor-pointer transition-all duration-200 ${selected ? 'border-primary ring-2 ring-primary/20 bg-primary/5' : 'border-border hover:border-primary/50'}`}
      onClick={onClick}
    >
      <CardContent className="flex items-center gap-3 p-4">
        <div className={`p-2 rounded-lg ${selected ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className={`font-semibold text-sm ${selected ? 'text-primary' : 'text-foreground'}`}>{title}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function ToneButton({ label, selected, onClick }: any) {
  return (
    <Button
      type="button"
      variant={selected ? 'default' : 'outline'}
      size="sm"
      onClick={onClick}
      className="flex-1"
    >
      {label}
    </Button>
  )
}

export default function Home() {
  const [contentType, setContentType] = useState<'social_media' | 'email'>('social_media')
  const [formData, setFormData] = useState({
    topic: '',
    audience: 'B2B Professionals',
    tone: 'Professional',
    platform: 'LinkedIn',
    keyMessage: '',
    graphicsStyle: 'Simple',
    graphicsMood: ''
  })

  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<MarketingResponse | null>(null)
  const [imageFiles, setImageFiles] = useState<ArtifactFile[]>([])
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [imageError, setImageError] = useState(false)
  const [sampleMode, setSampleMode] = useState(false)

  const handleCopy = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const handleGenerate = async () => {
    setLoading(true)
    setResponse(null)
    setImageFiles([])
    setImageError(false)

    try {
      const message = `Create ${contentType === 'email' ? 'an email campaign' : 'a social media post'} for ${formData.platform}.
Topic: ${formData.topic}
Target Audience: ${formData.audience}
Tone: ${formData.tone}
Key Message: ${formData.keyMessage}
Graphics Style: ${formData.graphicsStyle}
${formData.graphicsMood ? `Graphics Mood/Theme: ${formData.graphicsMood}` : ''}`

      const result = await callAIAgent(message, MARKETING_COORDINATOR_ID)

      if (result.success) {
        const data = result?.response?.result?.data as MarketingResponse
        setResponse(data)

        // Extract image files from module_outputs
        const files = Array.isArray(result?.module_outputs?.artifact_files)
          ? result.module_outputs.artifact_files
          : []
        setImageFiles(files)
      }
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadSampleData = () => {
    if (sampleMode) {
      setFormData({
        topic: 'AI Product Launch - Revolutionary Collaboration Platform',
        audience: 'B2B Professionals',
        tone: 'Professional',
        platform: 'LinkedIn',
        keyMessage: 'Transform team productivity with AI-powered workflow automation',
        graphicsStyle: 'Complex',
        graphicsMood: 'Modern, innovative, tech-forward'
      })
      setContentType('social_media')

      // Set sample response
      setResponse({
        content_type: 'social_media',
        platform: 'LinkedIn',
        marketing_copy: {
          copy: "🚀 Exciting news! We're thrilled to introduce our latest innovation that's set to transform how teams collaborate.\n\nImagine cutting your project coordination time in half while boosting team productivity by 40%. That's exactly what our new platform delivers.\n\n✨ Key features:\n• Real-time collaboration tools\n• AI-powered workflow automation\n• Seamless integration with your favorite apps\n• Enterprise-grade security\n\nJoin thousands of forward-thinking companies already experiencing the difference.\n\n👉 Get started with a free 14-day trial—no credit card required!",
          subject_line: '',
          hashtags: ['#ProductLaunch', '#Productivity', '#Collaboration', '#Innovation', '#TechNews', '#BusinessTools'],
          call_to_action: 'Get started with a free 14-day trial—no credit card required!'
        },
        seo_analysis: {
          seo_score: '87/100',
          readability_score: 'Grade 7/Flesch-Kincaid 70',
          keyword_recommendations: ['productivity toolkit', 'career growth', 'young professionals', 'free career resources', 'AI automation'],
          optimization_suggestions: [
            'Consider adding a keyword to the image ALT text.',
            'Include a question in the first line to increase engagement.',
            'Add a direct link to the toolkit in the post above the fold.',
            'Use power words to increase click-through rate.'
          ]
        },
        visual_assets: {
          description: 'A modern, eye-catching graphic featuring young professionals collaborating around a laptop, with bold text: "Unlock Productivity – Free Toolkit Inside!" in brand colors.',
          asset_type: 'social media graphic'
        },
        campaign_readiness: 'ready',
        next_steps: [
          'Implement optimization suggestions for improved performance.',
          'Schedule the post during high engagement hours for your audience.',
          'Track clickthrough and download rates to measure campaign impact.'
        ]
      })
      setImageFiles([])
    } else {
      setFormData({
        topic: '',
        audience: 'B2B Professionals',
        tone: 'Professional',
        platform: 'LinkedIn',
        keyMessage: '',
        graphicsStyle: 'Simple',
        graphicsMood: ''
      })
      setResponse(null)
      setImageFiles([])
    }
  }

  const getSEOScoreColor = (score: string) => {
    const numScore = parseInt(score)
    if (numScore >= 80) return 'bg-green-500/10 text-green-700 border-green-500/20'
    if (numScore >= 60) return 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20'
    return 'bg-red-500/10 text-red-700 border-red-500/20'
  }

  const wordCount = response?.marketing_copy?.copy ? response.marketing_copy.copy.split(/\s+/).length : 0
  const charCount = response?.marketing_copy?.copy?.length ?? 0

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Marketing Team Hub</h1>
              <p className="text-sm text-muted-foreground">AI-powered content creation, SEO analysis, and visual assets</p>
            </div>
            <div className="flex items-center gap-3">
              <Label htmlFor="sample-mode" className="text-sm text-muted-foreground">Sample Data</Label>
              <Button
                variant={sampleMode ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  setSampleMode(!sampleMode)
                  setTimeout(() => {
                    if (!sampleMode) loadSampleData()
                    else loadSampleData()
                  }, 0)
                }}
              >
                {sampleMode ? 'ON' : 'OFF'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Column - Input Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Content Type</CardTitle>
                <CardDescription>Select the type of content you want to create</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ContentTypeCard
                  icon={Share2}
                  title="Social Media Post"
                  description="Instagram, Twitter, LinkedIn, Facebook"
                  selected={contentType === 'social_media'}
                  onClick={() => setContentType('social_media')}
                />
                <ContentTypeCard
                  icon={Mail}
                  title="Email Campaign"
                  description="Newsletters, promotions, announcements"
                  selected={contentType === 'email'}
                  onClick={() => setContentType('email')}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Content Brief</CardTitle>
                <CardDescription>Provide details about your marketing content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="topic">Topic</Label>
                  <Input
                    id="topic"
                    placeholder="e.g., Product launch, Event promotion, Company update"
                    value={formData.topic}
                    onChange={(e) => setFormData(prev => ({ ...prev, topic: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="audience">Target Audience</Label>
                  <Select value={formData.audience} onValueChange={(value) => setFormData(prev => ({ ...prev, audience: value }))}>
                    <SelectTrigger id="audience">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="B2B Professionals">B2B Professionals</SelectItem>
                      <SelectItem value="B2C Consumers">B2C Consumers</SelectItem>
                      <SelectItem value="Gen Z">Gen Z</SelectItem>
                      <SelectItem value="Millennials">Millennials</SelectItem>
                      <SelectItem value="Gen X">Gen X</SelectItem>
                      <SelectItem value="Baby Boomers">Baby Boomers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Tone</Label>
                  <div className="flex gap-2">
                    <ToneButton label="Professional" selected={formData.tone === 'Professional'} onClick={() => setFormData(prev => ({ ...prev, tone: 'Professional' }))} />
                    <ToneButton label="Casual" selected={formData.tone === 'Casual'} onClick={() => setFormData(prev => ({ ...prev, tone: 'Casual' }))} />
                    <ToneButton label="Playful" selected={formData.tone === 'Playful'} onClick={() => setFormData(prev => ({ ...prev, tone: 'Playful' }))} />
                    <ToneButton label="Bold" selected={formData.tone === 'Bold'} onClick={() => setFormData(prev => ({ ...prev, tone: 'Bold' }))} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="platform">Platform</Label>
                  <Select value={formData.platform} onValueChange={(value) => setFormData(prev => ({ ...prev, platform: value }))}>
                    <SelectTrigger id="platform">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                      <SelectItem value="Instagram">Instagram</SelectItem>
                      <SelectItem value="Twitter">Twitter</SelectItem>
                      <SelectItem value="Facebook">Facebook</SelectItem>
                      <SelectItem value="Email">Email</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="keyMessage">Key Message</Label>
                  <Textarea
                    id="keyMessage"
                    placeholder="What's the main message you want to communicate?"
                    rows={3}
                    value={formData.keyMessage}
                    onChange={(e) => setFormData(prev => ({ ...prev, keyMessage: e.target.value }))}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Graphics Preferences</CardTitle>
                <CardDescription>Customize your visual assets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Style</Label>
                  <div className="flex gap-2">
                    <ToneButton label="Simple" selected={formData.graphicsStyle === 'Simple'} onClick={() => setFormData(prev => ({ ...prev, graphicsStyle: 'Simple' }))} />
                    <ToneButton label="Complex" selected={formData.graphicsStyle === 'Complex'} onClick={() => setFormData(prev => ({ ...prev, graphicsStyle: 'Complex' }))} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="graphicsMood">Mood/Theme (Optional)</Label>
                  <Input
                    id="graphicsMood"
                    placeholder="e.g., Modern, vibrant, minimalist, luxurious"
                    value={formData.graphicsMood}
                    onChange={(e) => setFormData(prev => ({ ...prev, graphicsMood: e.target.value }))}
                  />
                </div>
              </CardContent>
            </Card>

            <Button
              className="w-full"
              size="lg"
              onClick={handleGenerate}
              disabled={loading || !formData.topic || !formData.keyMessage}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating your marketing content...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Generate Content
                </>
              )}
            </Button>
          </div>

          {/* Right Column - Results Panel */}
          <div className="lg:col-span-3">
            {!response && !loading && (
              <Card className="h-full flex items-center justify-center min-h-[600px]">
                <CardContent className="text-center py-12">
                  <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Ready to Create</h3>
                  <p className="text-sm text-muted-foreground max-w-md">
                    Fill in the content brief on the left and click "Generate Content" to create your marketing materials with AI-powered insights.
                  </p>
                </CardContent>
              </Card>
            )}

            {loading && (
              <Card className="h-full flex items-center justify-center min-h-[600px]">
                <CardContent className="text-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Creating Your Marketing Content</h3>
                  <p className="text-sm text-muted-foreground">
                    Generating copy, analyzing SEO, and preparing visual assets...
                  </p>
                </CardContent>
              </Card>
            )}

            {response && !loading && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Marketing Package Ready</CardTitle>
                      <CardDescription>
                        {response.platform} • {response.content_type === 'social_media' ? 'Social Media' : 'Email'} •
                        <Badge variant="outline" className="ml-2 capitalize">{response.campaign_readiness}</Badge>
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="content" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="content">
                        <FileText className="h-4 w-4 mr-2" />
                        Content
                      </TabsTrigger>
                      <TabsTrigger value="seo">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        SEO Analysis
                      </TabsTrigger>
                      <TabsTrigger value="graphics">
                        <Image className="h-4 w-4 mr-2" />
                        Graphics
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="content" className="space-y-4 mt-4">
                      <div className="space-y-3">
                        {response.marketing_copy?.subject_line && (
                          <div className="p-4 bg-muted rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <Label className="text-sm font-semibold">Subject Line</Label>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleCopy(response.marketing_copy.subject_line, 'subject')}
                              >
                                {copiedField === 'subject' ? (
                                  <Check className="h-4 w-4 text-green-600" />
                                ) : (
                                  <Copy className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                            <p className="text-sm">{response.marketing_copy.subject_line}</p>
                          </div>
                        )}

                        <div className="p-4 bg-muted rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <Label className="text-sm font-semibold">Marketing Copy</Label>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">{wordCount} words • {charCount} chars</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleCopy(response.marketing_copy?.copy ?? '', 'copy')}
                              >
                                {copiedField === 'copy' ? (
                                  <Check className="h-4 w-4 text-green-600" />
                                ) : (
                                  <Copy className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                          </div>
                          <ScrollArea className="h-[250px]">
                            <p className="text-sm whitespace-pre-wrap">{response.marketing_copy?.copy}</p>
                          </ScrollArea>
                        </div>

                        {Array.isArray(response.marketing_copy?.hashtags) && response.marketing_copy.hashtags.length > 0 && (
                          <div className="p-4 bg-muted rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <Label className="text-sm font-semibold">Hashtags</Label>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleCopy(response.marketing_copy.hashtags.join(' '), 'hashtags')}
                              >
                                {copiedField === 'hashtags' ? (
                                  <Check className="h-4 w-4 text-green-600" />
                                ) : (
                                  <Copy className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {response.marketing_copy.hashtags.map((tag, i) => (
                                <Badge key={i} variant="secondary">{tag}</Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {response.marketing_copy?.call_to_action && (
                          <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                            <Label className="text-sm font-semibold text-primary mb-2 block">Call to Action</Label>
                            <p className="text-sm font-medium">{response.marketing_copy.call_to_action}</p>
                          </div>
                        )}

                        {Array.isArray(response.next_steps) && response.next_steps.length > 0 && (
                          <div className="p-4 bg-muted rounded-lg">
                            <Label className="text-sm font-semibold mb-2 block">Next Steps</Label>
                            <ul className="space-y-1">
                              {response.next_steps.map((step, i) => (
                                <li key={i} className="text-sm flex items-start gap-2">
                                  <span className="text-primary mt-0.5">•</span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </TabsContent>

                    <TabsContent value="seo" className="space-y-4 mt-4">
                      <div className="grid grid-cols-2 gap-4">
                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-sm text-muted-foreground">SEO Score</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className={`inline-flex items-center justify-center px-4 py-2 rounded-lg border ${getSEOScoreColor(response.seo_analysis?.seo_score ?? '0')}`}>
                              <span className="text-2xl font-bold">{response.seo_analysis?.seo_score}</span>
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-sm text-muted-foreground">Readability</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-lg font-semibold">{response.seo_analysis?.readability_score}</p>
                          </CardContent>
                        </Card>
                      </div>

                      {Array.isArray(response.seo_analysis?.keyword_recommendations) && response.seo_analysis.keyword_recommendations.length > 0 && (
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-sm">Keyword Recommendations</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-2">
                              {response.seo_analysis.keyword_recommendations.map((keyword, i) => (
                                <Badge key={i} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                  {keyword}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {Array.isArray(response.seo_analysis?.optimization_suggestions) && response.seo_analysis.optimization_suggestions.length > 0 && (
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-sm">Optimization Suggestions</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {response.seo_analysis.optimization_suggestions.map((suggestion, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                                  <span>{suggestion}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      )}
                    </TabsContent>

                    <TabsContent value="graphics" className="space-y-4 mt-4">
                      {response.visual_assets?.description && (
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-sm">Visual Asset Description</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground mb-2">
                              <strong>Type:</strong> {response.visual_assets.asset_type}
                            </p>
                            <p className="text-sm">{response.visual_assets.description}</p>
                          </CardContent>
                        </Card>
                      )}

                      {imageFiles.length > 0 && (
                        <Card>
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-sm">Generated Graphics</CardTitle>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  const url = imageFiles[0]?.file_url
                                  if (url) {
                                    const link = document.createElement('a')
                                    link.href = url
                                    link.download = imageFiles[0]?.name || 'marketing-graphic.png'
                                    link.click()
                                  }
                                }}
                              >
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent>
                            {imageFiles.map((file, i) => (
                              <div key={i} className="rounded-lg overflow-hidden border">
                                {!imageError ? (
                                  <img
                                    src={file.file_url}
                                    alt={file.name || 'Generated marketing graphic'}
                                    className="w-full h-auto object-contain max-h-[400px]"
                                    onError={() => setImageError(true)}
                                  />
                                ) : (
                                  <div className="p-8 text-center bg-muted">
                                    <Image className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                                    <p className="text-sm text-muted-foreground">Image preview unavailable</p>
                                    <a
                                      href={file.file_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-sm text-primary hover:underline"
                                    >
                                      Open in new tab
                                    </a>
                                  </div>
                                )}
                              </div>
                            ))}
                          </CardContent>
                        </Card>
                      )}

                      {imageFiles.length === 0 && (
                        <Card className="border-dashed">
                          <CardContent className="text-center py-12">
                            <Image className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                            <p className="text-sm text-muted-foreground">
                              Graphics will be generated with your marketing content
                            </p>
                          </CardContent>
                        </Card>
                      )}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Agent Status Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-sm">Powered By</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${loading ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                <span>Marketing Coordinator (Orchestrator)</span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <span>Content Writer Agent</span>
              <Separator orientation="vertical" className="h-4" />
              <span>SEO Analyst Agent</span>
              <Separator orientation="vertical" className="h-4" />
              <span>Graphics Generator Agent</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
