import { trigger, transition, style, query, animate, group } from '@angular/animations';

export const fadeAnimation = trigger('routeAnimations', [
  transition('* <=> *', [
    // Sayfaların üst üste binmesini sağlayarak zıplamayı önleme
    query(':enter, :leave', [
      style({
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%'
      })
    ], { optional: true }),

    // Yeni gelen sayfanın başlangıçta görünmez olması
    query(':enter', [
      style({ opacity: 0 })
    ], { optional: true }),

    // Eski sayfa solarken yeni sayfa belirir (eş zamanlı yumuşak geçiş)
    group([
      query(':leave', [
        animate('200ms ease-out', style({ opacity: 0 }))
      ], { optional: true }),
      query(':enter', [
        animate('300ms ease-in', style({ opacity: 1 }))
      ], { optional: true })
    ])
  ])
]);
