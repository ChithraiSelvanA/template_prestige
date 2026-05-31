export const templateId = 'template_prestige'

export const routes = [
    '/',
    '/about',
    '/academics',
    '/activities',
    '/admission',
    '/contact',
    '/events',
    '/faculty',
    '/infrastructure',
    '/gallery',
    '/disclosure',
]

export function adaptData(schoolData: any) {
    return {
        school: schoolData,
    }
}
