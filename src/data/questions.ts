export type Option = {
    text: string;
    points: number;
};

export type Question = {
    id: string;
    text: string;
    options: Option[];
};

export type Category = {
    id: string;
    title: string;
    questions: Question[];
};

export const categories: Category[] = [
    {
        id: 'clarity',
        title: 'Brand Clarity',
        questions: [
            {
                id: 'c1',
                text: 'How clearly can you describe what your business does to a new customer?',
                options: [
                    { text: 'Very clearly — people understand us immediately', points: 4 },
                    { text: 'Somewhat clearly — sometimes we have to explain', points: 3 },
                    { text: 'Not very clearly — we often get confused reactions', points: 1 },
                    { text: 'We struggle to explain it consistently', points: 0 },
                ]
            },
            {
                id: 'c2',
                text: 'Do you have a defined target customer you design your brand around?',
                options: [
                    { text: 'Yes, very specific', points: 4 },
                    { text: 'Somewhat defined', points: 3 },
                    { text: 'Broad or unclear', points: 1 },
                    { text: 'No defined target customer', points: 0 },
                ]
            },
            {
                id: 'c3',
                text: 'How consistent is your messaging across your website, vehicles, and marketing?',
                options: [
                    { text: 'Fully consistent everywhere', points: 4 },
                    { text: 'Mostly consistent with small differences', points: 3 },
                    { text: 'Noticeable differences between platforms', points: 1 },
                    { text: 'No real consistency', points: 0 },
                ]
            },
            {
                id: 'c4',
                text: 'Does your brand communicate professionalism and trust at first glance?',
                options: [
                    { text: 'Yes, immediately', points: 4 },
                    { text: 'Usually, but not always', points: 3 },
                    { text: 'Only in some places', points: 1 },
                    { text: 'Not reliably', points: 0 },
                ]
            },
            {
                id: 'c5',
                text: 'How confident are you that your brand reflects the quality of your work?',
                options: [
                    { text: 'Very confident', points: 4 },
                    { text: 'Somewhat confident', points: 3 },
                    { text: 'Unsure', points: 1 },
                    { text: 'Not confident', points: 0 },
                ]
            }
        ]
    },
    {
        id: 'visual',
        title: 'Visual Consistency',
        questions: [
            {
                id: 'v1',
                text: 'Do you use the same logo, colors, and fonts across all materials?',
                options: [
                    { text: 'Yes, consistently', points: 4 },
                    { text: 'Mostly, with minor variations', points: 3 },
                    { text: 'Frequently inconsistent', points: 1 },
                    { text: 'No standard at all', points: 0 },
                ]
            },
            {
                id: 'v2',
                text: 'Are your brand colors reproduced accurately on vehicles, signs, and print?',
                options: [
                    { text: 'Yes, consistently', points: 4 },
                    { text: 'Mostly, with small variations', points: 3 },
                    { text: 'Often inconsistent', points: 1 },
                    { text: 'Not sure / no standards', points: 0 },
                ]
            },
            {
                id: 'v3',
                text: 'Do your vehicles visually match each other as a fleet?',
                options: [
                    { text: 'Yes, they look uniform', points: 4 },
                    { text: 'Mostly, with minor differences', points: 3 },
                    { text: 'Some match, some don’t', points: 1 },
                    { text: 'No consistency between vehicles', points: 0 },
                ]
            },
            {
                id: 'v4',
                text: 'Do you have brand guidelines or standards documented?',
                options: [
                    { text: 'Yes, formal guidelines', points: 4 },
                    { text: 'Informal guidelines', points: 3 },
                    { text: 'Only in someone’s head', points: 1 },
                    { text: 'No guidelines', points: 0 },
                ]
            },
            {
                id: 'v5',
                text: 'How often do you remake graphics because they didn’t match?',
                options: [
                    { text: 'Rarely or never', points: 4 },
                    { text: 'Occasionally', points: 3 },
                    { text: 'Frequently', points: 1 },
                    { text: 'All the time', points: 0 },
                ]
            }
        ]
    },
    {
        id: 'vehicle',
        title: 'Vehicle & Field Visibility',
        questions: [
            {
                id: 'vh1',
                text: 'How visible are your vehicles from a distance?',
                options: [
                    { text: 'Very visible and readable', points: 4 },
                    { text: 'Moderately visible', points: 3 },
                    { text: 'Hard to read unless close', points: 1 },
                    { text: 'Not very visible', points: 0 },
                ]
            },
            {
                id: 'vh2',
                text: 'Do your vehicles clearly communicate what services you offer?',
                options: [
                    { text: 'Yes, very clearly', points: 4 },
                    { text: 'Somewhat clearly', points: 3 },
                    { text: 'Not clearly', points: 1 },
                    { text: 'Not at all', points: 0 },
                ]
            },
            {
                id: 'vh3',
                text: 'How often do customers mention seeing your vehicles?',
                options: [
                    { text: 'Frequently', points: 4 },
                    { text: 'Occasionally', points: 3 },
                    { text: 'Rarely', points: 1 },
                    { text: 'Never', points: 0 },
                ]
            },
            {
                id: 'vh4',
                text: 'Are your vehicles designed for marketing or just identification?',
                options: [
                    { text: 'Designed for marketing', points: 4 },
                    { text: 'A mix of both', points: 3 },
                    { text: 'Mostly identification', points: 1 },
                    { text: 'Just logos or text', points: 0 },
                ]
            },
            {
                id: 'vh5',
                text: 'Do you track leads or inquiries that come from vehicle exposure?',
                options: [
                    { text: 'Yes, consistently', points: 4 },
                    { text: 'Sometimes', points: 3 },
                    { text: 'Rarely', points: 1 },
                    { text: 'Not at all', points: 0 },
                ]
            }
        ]
    },
    {
        id: 'trust',
        title: 'Professionalism & Trust Signals',
        questions: [
            {
                id: 't1',
                text: 'How professional does your brand appear compared to competitors?',
                options: [
                    { text: 'More professional', points: 4 },
                    { text: 'About the same', points: 3 },
                    { text: 'Slightly behind', points: 1 },
                    { text: 'Significantly behind', points: 0 },
                ]
            },
            {
                id: 't2',
                text: 'Do your vehicles and signage reflect the quality of your service?',
                options: [
                    { text: 'Yes, strongly', points: 4 },
                    { text: 'Mostly', points: 3 },
                    { text: 'Somewhat', points: 1 },
                    { text: 'Not at all', points: 0 },
                ]
            },
            {
                id: 't3',
                text: 'Do customers comment on your branding positively?',
                options: [
                    { text: 'Frequently', points: 4 },
                    { text: 'Occasionally', points: 3 },
                    { text: 'Rarely', points: 1 },
                    { text: 'Never', points: 0 },
                ]
            },
            {
                id: 't4',
                text: 'How current is your branding?',
                options: [
                    { text: 'Updated within the last 1–2 years', points: 4 },
                    { text: 'Updated 3–5 years ago', points: 3 },
                    { text: 'Older than 5 years', points: 1 },
                    { text: 'Not sure / very old', points: 0 },
                ]
            },
            {
                id: 't5',
                text: 'Does your brand help you win trust before the first conversation?',
                options: [
                    { text: 'Yes, consistently', points: 4 },
                    { text: 'Often', points: 3 },
                    { text: 'Sometimes', points: 1 },
                    { text: 'Rarely', points: 0 },
                ]
            }
        ]
    },
    {
        id: 'growth',
        title: 'Growth & Scalability Readiness',
        questions: [
            {
                id: 'g1',
                text: 'Can your brand scale easily as your business grows?',
                options: [
                    { text: 'Yes, fully scalable', points: 4 },
                    { text: 'Mostly scalable', points: 3 },
                    { text: 'Some limitations', points: 1 },
                    { text: 'Not scalable', points: 0 },
                ]
            },
            {
                id: 'g2',
                text: 'How easy is it to add new vehicles or locations while staying consistent?',
                options: [
                    { text: 'Very easy', points: 4 },
                    { text: 'Somewhat easy', points: 3 },
                    { text: 'Difficult', points: 1 },
                    { text: 'Very difficult', points: 0 },
                ]
            },
            {
                id: 'g3',
                text: 'Do you have a plan for future brand expansion?',
                options: [
                    { text: 'Yes, clearly defined', points: 4 },
                    { text: 'Rough idea', points: 3 },
                    { text: 'Minimal planning', points: 1 },
                    { text: 'No plan', points: 0 },
                ]
            },
            {
                id: 'g4',
                text: 'Does your current branding attract the type of customers you want more of?',
                options: [
                    { text: 'Yes, consistently', points: 4 },
                    { text: 'Sometimes', points: 3 },
                    { text: 'Rarely', points: 1 },
                    { text: 'Not at all', points: 0 },
                ]
            },
            {
                id: 'g5',
                text: 'How confident are you that your brand supports your long-term goals?',
                options: [
                    { text: 'Very confident', points: 4 },
                    { text: 'Somewhat confident', points: 3 },
                    { text: 'Unsure', points: 1 },
                    { text: 'Not confident', points: 0 },
                ]
            }
        ]
    }
];
