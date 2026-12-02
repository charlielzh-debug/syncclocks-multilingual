// i18n - 多语言翻译映射
export type Language = 'es' | 'mx' | 'sa' | 'br' | 'en';

export const translations: Record<Language, Record<string, string>> = {
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.products': 'Productos',
    'nav.industries': 'Sectores',
    'nav.guides': 'Guías',
    'nav.contact': 'Contacto',
    'nav.consulting': 'Solicitar Cotización',
    
    // Footer
    'footer.company': 'Sobre HC Electronics',
    'footer.products': 'Productos',
    'footer.industries': 'Sectores',
    'footer.guides': 'Guías Técnicas',
    'footer.contact': 'Contacto',
    'footer.privacy': 'Política de Privacidad',
    'footer.terms': 'Términos de Servicio',
    'footer.copyright': '© 2024 HC Electronics. Todos los derechos reservados.',
    
    // Contact Form
    'form.company': 'Empresa',
    'form.name': 'Nombre Completo',
    'form.email': 'Correo Electrónico',
    'form.phone': 'Teléfono',
    'form.message': 'Mensaje',
    'form.submit': 'Enviar',
    'form.required': 'Este campo es requerido',
    
    // Thanks Page
    'thanks.title': '¡Gracias por su consulta!',
    'thanks.message': 'Nos pondremos en contacto en 24 horas',
    'thanks.back': 'Volver al Inicio',
  },
  
  mx: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.products': 'Productos',
    'nav.industries': 'Sectores',
    'nav.guides': 'Guías',
    'nav.contact': 'Contacto',
    'nav.consulting': 'Solicitar Cotización',
    
    // Footer
    'footer.company': 'Sobre HC Electronics',
    'footer.products': 'Productos',
    'footer.industries': 'Sectores',
    'footer.guides': 'Guías Técnicas',
    'footer.contact': 'Contacto',
    'footer.privacy': 'Política de Privacidad',
    'footer.terms': 'Términos de Servicio',
    'footer.copyright': '© 2024 HC Electronics. Todos los derechos reservados.',
    
    // Contact Form
    'form.company': 'Empresa',
    'form.name': 'Nombre Completo',
    'form.email': 'Correo Electrónico',
    'form.phone': 'Teléfono',
    'form.message': 'Mensaje',
    'form.submit': 'Enviar',
    'form.required': 'Este campo es requerido',
    
    // Thanks Page
    'thanks.title': '¡Gracias por su consulta!',
    'thanks.message': 'Nos pondremos en contacto en 24 horas',
    'thanks.back': 'Volver al Inicio',
  },
  
  sa: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.products': 'المنتجات',
    'nav.industries': 'القطاعات',
    'nav.guides': 'الأدلة',
    'nav.contact': 'تواصل معنا',
    'nav.consulting': 'طلب عرض أسعار',
    
    // Footer
    'footer.company': 'عن HC Electronics',
    'footer.products': 'المنتجات',
    'footer.industries': 'القطاعات',
    'footer.guides': 'الأدلة التقنية',
    'footer.contact': 'تواصل معنا',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'footer.copyright': '© 2024 HC Electronics. جميع الحقوق محفوظة.',
    
    // Contact Form
    'form.company': 'الشركة',
    'form.name': 'الاسم الكامل',
    'form.email': 'البريد الإلكتروني',
    'form.phone': 'رقم الهاتف',
    'form.message': 'الرسالة',
    'form.submit': 'إرسال',
    'form.required': 'هذا الحقل مطلوب',
    
    // Thanks Page
    'thanks.title': 'شكراً لاستفسارك!',
    'thanks.message': 'سنتصل بك خلال 24 ساعة',
    'thanks.back': 'العودة للرئيسية',
  },
  
  br: {
    // Navigation
    'nav.home': 'Início',
    'nav.products': 'Produtos',
    'nav.industries': 'Setores',
    'nav.guides': 'Guias',
    'nav.contact': 'Contato',
    'nav.consulting': 'Solicitar Orçamento',
    
    // Footer
    'footer.company': 'Sobre a HC Electronics',
    'footer.products': 'Produtos',
    'footer.industries': 'Setores',
    'footer.guides': 'Guias Técnicas',
    'footer.contact': 'Contato',
    'footer.privacy': 'Política de Privacidade',
    'footer.terms': 'Termos de Serviço',
    'footer.copyright': '© 2024 HC Electronics. Todos os direitos reservados.',
    
    // Contact Form
    'form.company': 'Empresa',
    'form.name': 'Nome Completo',
    'form.email': 'Email',
    'form.phone': 'Telefone',
    'form.message': 'Mensagem',
    'form.submit': 'Enviar',
    'form.required': 'Este campo é obrigatório',
    
    // Thanks Page
    'thanks.title': 'Obrigado pela sua consulta!',
    'thanks.message': 'Entraremos em contato em 24 horas',
    'thanks.back': 'Voltar ao Início',
  },
  
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.industries': 'Industries',
    'nav.guides': 'Guides',
    'nav.contact': 'Contact',
    'nav.consulting': 'Get Quote',
    
    // Footer
    'footer.company': 'About HC Electronics',
    'footer.products': 'Products',
    'footer.industries': 'Industries',
    'footer.guides': 'Technical Guides',
    'footer.contact': 'Contact',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.copyright': '© 2024 HC Electronics. All rights reserved.',
    
    // Contact Form
    'form.company': 'Company',
    'form.name': 'Full Name',
    'form.email': 'Email',
    'form.phone': 'Phone',
    'form.message': 'Message',
    'form.submit': 'Send',
    'form.required': 'This field is required',
    
    // Thanks Page
    'thanks.title': 'Thank you for your inquiry!',
    'thanks.message': 'We will contact you within 24 hours',
    'thanks.back': 'Back to Home',
  },
};

// 获取翻译文本
export function t(language: Language, key: string, fallback: string = key): string {
  return translations[language]?.[key] || fallback;
}
