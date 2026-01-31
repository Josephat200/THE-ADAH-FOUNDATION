import dbConnect from '../lib/mongodb';
import News from '../models/News';

async function seedNews() {
  await dbConnect();

  const newsData = {
    title: 'Community Empowerment and Environmental Conservation Day at Nyalunya',
    content: `On 27th December 2025, The Adah Foundation, in partnership with the Nyakach Environmental Club, conducted a Community Empowerment and Environmental Conservation Day at Nyalunya Primary School. The event was held in honour of Kante's late mother, celebrating her legacy through service, environmental stewardship, and community empowerment. The initiative brought together community members, youth, and pupils to promote environmental conservation, health awareness, and dignity for girls.

What We Did
During our visit, we conducted a number of activities as follows;
• Tree Planting: Led by the Nyakach Environmental Club with participation from students and community members.
• Health Talk & Awareness Session: Coordinated and facilitated by THE ADAH FOUNDATION, focusing on hygiene, menstrual health, and general wellbeing.
• Distribution of Sanitary Towels: Coordinated by THE ADAH FOUNDATION to support menstrual hygiene and reduce period-related school absenteeism.
• Friendly Ball Games: Organized to promote teamwork, physical fitness, and social cohesion among the youth

How We Helped:
• Donations: We provided much-needed supplies to enhance the health talk, and dignity kits distribution.
• Health Education: We offered guidance on hygiene practices and wellness.
• Engagement: Our team spent time with the young adolescents, fostering a sense of connection and support, encouraging them to pursue their dreams and stay hopeful about the future.

Impact on the Community:
Through a collaborative Community Empowerment & Environmental Conservation Day activity at Nyalunya Primary School, organized by The Adah Foundation in partnership with the Nyakach Environmental Group, participants—including school-going girls, youth, and community members—experienced transformative learning and practical engagement. The event raised improved awareness on environmental conservation and climate action by highlighting the vital role of trees in combating climate change, regulating rainfall, preventing soil erosion, and fostering sustainable practices through hands-on discussions and initiatives. At the same time, it delivered enhanced knowledge on health, hygiene, and menstrual health via targeted education sessions and resource distribution, equipping girls with essential information to manage their well-being confidently. As a result, this integrated approach led to increased dignity and confidence among school-going girls, empowering them to stay in school without fear of menstrual-related challenges, while nurturing a deeper sense of environmental stewardship and personal agency that ripples into stronger, more resilient communities in Nyakach and beyond.

Looking Ahead:
The Adah Foundation is committed to scaling up our integrated impact across more schools and communities in Nyakach and beyond. Building on the momentum of tree planting, health and hygiene education, and dignity kit distribution, we plan to reach even more girls by providing additional dignity kits to combat menstrual poverty, expand climate-resilient tree-planting drives to strengthen environmental conservation, and conduct regular health, hygiene, and menstrual health talks to build lasting knowledge and confidence. These efforts will empower thousands more school-going girls to thrive academically and personally while fostering sustainable communities resilient to climate challenges.

We invite well-wishers, partners, donors, and like-minded organizations to join us in this mission—your support through funding, in-kind contributions (such as sanitary products or seedlings), volunteer participation, or collaborations will help us target more schools, plant thousands of additional trees, and deliver essential talks that create ripple effects of dignity, health, and environmental stewardship. Together, we can turn today's successes into tomorrow's widespread transformation. Reach out to The Adah Foundation to partner with us and make a lasting difference.`,
    date: new Date('2025-12-27')
  };

  try {
    const existingNews = await News.findOne({ title: newsData.title });
    if (!existingNews) {
      const news = new News(newsData);
      await news.save();
      console.log('News seeded successfully');
    } else {
      console.log('News already exists');
    }
  } catch (error) {
    console.error('Error seeding news:', error);
  }

  process.exit();
}

seedNews();