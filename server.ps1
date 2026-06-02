$port = 8080
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Server started at http://localhost:$port/"
while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $urlPath = $request.Url.LocalPath.TrimStart('/')
        if ($urlPath -eq "") {
            $urlPath = "pagina inicial.html"
        }
        
        # Decode URL encoding (e.g. %20 to space)
        $urlPath = [System.Uri]::UnescapeDataString($urlPath)
        
        $localPath = Join-Path $PSScriptRoot $urlPath
        
        if (Test-Path $localPath -PathType Container) {
            $localPath = Join-Path $localPath "pagina inicial.html"
        }
        
        if (Test-Path $localPath) {
            $bytes = [System.IO.File]::ReadAllBytes($localPath)
            $response.ContentLength64 = $bytes.Length
            
            # Content-Type header
            if ($localPath.EndsWith(".html")) { 
                $response.ContentType = "text/html; charset=utf-8" 
            }
            elseif ($localPath.EndsWith(".js")) { 
                $response.ContentType = "application/javascript" 
            }
            elseif ($localPath.EndsWith(".css")) { 
                $response.ContentType = "text/css" 
            }
            elseif ($localPath.EndsWith(".png")) { 
                $response.ContentType = "image/png" 
            }
            elseif ($localPath.EndsWith(".jpg") -or $localPath.EndsWith(".jpeg")) { 
                $response.ContentType = "image/jpeg" 
            }
            elseif ($localPath.EndsWith(".mp4")) { 
                $response.ContentType = "video/mp4" 
            }
            
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
        }
        $response.Close()
    } catch {
        # Silent catch to prevent script from stopping on minor socket errors
    }
}
