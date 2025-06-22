import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { usePWAUpdate } from '@/hooks/useRegisterSW';
import { RefreshCw, X, Wifi, WifiOff } from 'lucide-react';

export function PWAUpdatePrompt() {
  const { offlineReady, needRefresh, updateServiceWorker, close } = usePWAUpdate();

  if (!offlineReady && !needRefresh) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm">
      <Card className="border-2 shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {offlineReady ? (
                <WifiOff className="h-5 w-5 text-green-600" />
              ) : (
                <RefreshCw className="h-5 w-5 text-blue-600" />
              )}
              <CardTitle className="text-base">
                {offlineReady ? 'App Ready!' : 'Update Available'}
              </CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={close}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <CardDescription>
            {offlineReady
              ? 'App is ready to work offline'
              : 'New content is available, click to update'}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex space-x-2">
            {needRefresh && (
              <Button
                onClick={() => updateServiceWorker(true)}
                size="sm"
                className="flex items-center space-x-1"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Update</span>
              </Button>
            )}
            <Button
              variant="outline"
              onClick={close}
              size="sm"
            >
              {needRefresh ? 'Later' : 'OK'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
