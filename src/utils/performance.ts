// Performance monitoring utilities
export class PerformanceMonitor {
  private static metrics: Map<string, number> = new Map()

  static init() {
    // Monitor Web Vitals
    this.observeWebVitals()
    
    // Monitor resource loading
    this.observeResourceTiming()
    
    // Monitor long tasks
    this.observeLongTasks()

    // Report on page unload
    window.addEventListener('beforeunload', () => {
      this.reportMetrics()
    })
  }

  private static observeWebVitals() {
    // Core Web Vitals observer
    if ('PerformanceObserver' in window) {
      // Largest Contentful Paint (LCP)
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const lastEntry = entries[entries.length - 1]
        this.metrics.set('LCP', lastEntry.startTime)
        this.reportVital('LCP', lastEntry.startTime)
      })
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] })

      // First Input Delay (FID)
      const fidObserver = new PerformanceObserver((list) => {
        const firstInput = list.getEntries()[0] as any
        const fid = firstInput.processingStart - firstInput.startTime
        this.metrics.set('FID', fid)
        this.reportVital('FID', fid)
      })
      fidObserver.observe({ entryTypes: ['first-input'], buffered: true })

      // Cumulative Layout Shift (CLS)
      let clsValue = 0
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const layoutShift = entry as any
          if (!layoutShift.hadRecentInput) {
            clsValue += layoutShift.value
          }
        }
        this.metrics.set('CLS', clsValue)
        this.reportVital('CLS', clsValue)
      })
      clsObserver.observe({ entryTypes: ['layout-shift'], buffered: true })
    }
  }

  private static observeResourceTiming() {
    if ('PerformanceObserver' in window) {
      const resourceObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        
        entries.forEach((entry) => {
          const resource = entry as PerformanceResourceTiming
          
          // Track slow resources
          if (resource.duration > 1000) {
            console.warn(`Slow resource detected: ${resource.name} took ${resource.duration}ms`)
            
            // Report to analytics
            this.reportEvent('slow_resource', {
              resource_name: resource.name,
              duration: resource.duration,
              size: resource.transferSize
            })
          }
        })
      })
      resourceObserver.observe({ entryTypes: ['resource'] })
    }
  }

  private static observeLongTasks() {
    if ('PerformanceObserver' in window) {
      const longTaskObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        
        entries.forEach((entry) => {
          console.warn(`Long task detected: ${entry.duration}ms`)
          
          // Report to analytics
          this.reportEvent('long_task', {
            duration: entry.duration,
            start_time: entry.startTime
          })
        })
      })
      longTaskObserver.observe({ entryTypes: ['longtask'] })
    }
  }

  private static reportVital(name: string, value: number) {
    // Determine if the vital is good, needs improvement, or poor
    let rating = 'good'
    
    switch (name) {
      case 'LCP':
        rating = value <= 2500 ? 'good' : value <= 4000 ? 'needs-improvement' : 'poor'
        break
      case 'FID':
        rating = value <= 100 ? 'good' : value <= 300 ? 'needs-improvement' : 'poor'
        break
      case 'CLS':
        rating = value <= 0.1 ? 'good' : value <= 0.25 ? 'needs-improvement' : 'poor'
        break
    }

    console.log(`${name}: ${value} (${rating})`)
    
    // Report to analytics
    this.reportEvent('web_vital', {
      name,
      value,
      rating
    })
  }

  private static reportEvent(eventName: string, parameters: any) {
    // Report to Google Analytics if available
    if (window.gtag) {
      window.gtag('event', eventName, parameters)
    }
    
    // You can add other analytics providers here
  }

  private static reportMetrics() {
    // Report all collected metrics
    this.metrics.forEach((value, key) => {
      this.reportEvent('performance_metric', {
        metric_name: key,
        metric_value: value
      })
    })
  }

  // Utility method to measure custom performance
  static measureCustom(name: string, fn: () => void) {
    const start = performance.now()
    fn()
    const end = performance.now()
    const duration = end - start
    
    this.metrics.set(name, duration)
    this.reportEvent('custom_timing', {
      name,
      duration
    })
    
    return duration
  }

  // Mark important user interactions
  static markInteraction(name: string) {
    performance.mark(`interaction-${name}`)
    this.reportEvent('user_interaction', { interaction: name })
  }
}

// Extend window interface for TypeScript
declare global {
  interface Window {
    gtag?: (...args: any[]) => void
  }
}