// 模拟数据生成器 - 会计工厂驾驶舱

// 随机数工具
const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min: number, max: number, decimals: number = 2) => 
  parseFloat((Math.random() * (max - min) + min).toFixed(decimals));

// ============ 企业端数据 ============
export const companyData = {
  totalCompanies: 48,           // 对接代理记账公司数量
  totalCustomers: 12580,         // 代理企业总数
  newCustomersThisMonth: 326,   // 本月新增客户
  pendingTasks: 2156,           // 待处理账务
  completedTasks: 8934,          // 已完成账务
  bindingTasks: 856,            // 装订中任务
};

// 每月新增客户趋势 (近12个月)
export const monthlyNewCustomers = Array.from({ length: 12 }, (_, i) => ({
  month: `${i + 1}月`,
  value: random(200, 400),
}));

// 客户行业分布
export const industryDistribution = [
  { name: '制造业', value: 28.5, color: '#00c8ff' },
  { name: '服务业', value: 24.2, color: '#00ff88' },
  { name: '批发零售', value: 18.6, color: '#ff9500' },
  { name: '科技信息', value: 12.3, color: '#a855f7' },
  { name: '餐饮住宿', value: 8.9, color: '#ec4899' },
  { name: '其他', value: 7.5, color: '#64748b' },
];

// 账务处理进度
export const processingProgress = {
  completed: 78.5,
  inProgress: 18.2,
  overdue: 3.3,
};

// 各公司装订任务下发量 Top10
export const companyBindingTasks = [
  { name: '诚信财税代理', tasks: random(800, 1200) },
  { name: '金算盘财务', tasks: random(600, 900) },
  { name: '信达会计服务', tasks: random(500, 800) },
  { name: '中汇财务咨询', tasks: random(400, 700) },
  { name: '华泰代理记账', tasks: random(350, 600) },
  { name: '天正财务', tasks: random(300, 500) },
  { name: '恒通会计服务', tasks: random(250, 450) },
  { name: '利民财税代理', tasks: random(200, 400) },
  { name: '光明财务公司', tasks: random(150, 350) },
  { name: '永信会计服务', tasks: random(100, 300) },
];

// 装订任务分配比例
export const taskDistribution = {
  schoolRatio: 65.8,  // 分配至学校比例
  companyRatio: 34.2,
};

// ============ 学校端数据 ============
export const schoolData = {
  totalStudents: 1256,           // 实训参与学生人数
  activeGroups: 86,             // 实训小组数量
  completedBinding: 45230,      // 学生累计装订数量
  todayBinding: random(120, 200), // 今日装订数量
  averageAccuracy: 94.7,         // 平均正确率
  averageScore: 87.3,           // 平均综合得分
};

// 实训进度数据
export const trainingProgress = [
  { name: '凭证录入', completed: 98.2, inProgress: 1.8 },
  { name: '票据审核', completed: 95.6, inProgress: 4.4 },
  { name: '账务核算', completed: 92.1, inProgress: 7.9 },
  { name: '报表编制', completed: 88.5, inProgress: 11.5 },
  { name: '凭证装订', completed: 85.3, inProgress: 14.7 },
];

// 学生得分分布
export const scoreDistribution = [
  { range: '90-100', count: 486, color: '#00ff88' },
  { range: '80-89', count: 423, color: '#00c8ff' },
  { range: '70-79', count: 198, color: '#ff9500' },
  { range: '60-69', count: 98, color: '#f97316' },
  { range: '<60', count: 51, color: '#ef4444' },
];

// 教师指导统计
export const teacherGuidance = {
  totalGuides: 3248,
  avgPerTeacher: 42,
  interventionRate: 12.5,
  resolvedRate: 96.8,
};

// 实训完成率趋势 (近8周)
export const weeklyCompletionRate = Array.from({ length: 8 }, (_, i) => ({
  week: `第${i + 1}周`,
  rate: randomFloat(82, 96, 1),
}));

// ============ 成效端数据 ============
export const employmentData = {
  certificateRate: 76.8,        // 初级会计证持证率
  internshipRate: 68.5,        // 实习转化率
  employmentRate: 72.3,         // 对口就业率
  satisfactionScore: 4.52,     // 企业满意度 (5分制)
  satisfactionRate: 92.6,      // 满意度优良率
  excellentRate: 38.7,         // 优秀学员比例
  avgSalary: 6850,              // 平均薪资
};

// 教学质量评价雷达图
export const teachingQuality = [
  { name: '教学准备', teacher: 92, company: 88 },
  { name: '指导有效性', teacher: 88, company: 85 },
  { name: '学生素质', teacher: 85, company: 90 },
  { name: '课程匹配度', teacher: 90, company: 82 },
  { name: '沟通效率', teacher: 86, company: 92 },
  { name: '问题解决', teacher: 84, company: 87 },
];

// 就业趋势 (近6个月)
export const employmentTrend = [
  { month: '10月', rate: 65.2 },
  { month: '11月', rate: 67.8 },
  { month: '12月', rate: 69.5 },
  { month: '1月', rate: 70.1 },
  { month: '2月', rate: 71.8 },
  { month: '3月', rate: 72.3 },
];

// 企业满意度分布
export const satisfactionDistribution = [
  { level: '非常满意', count: 856, percent: 48.5 },
  { level: '满意', count: 682, percent: 38.6 },
  { level: '一般', count: 156, percent: 8.8 },
  { level: '不满意', count: 71, percent: 4.1 },
];

// ============ 时间相关数据 ============
export const getCurrentTime = () => {
  const now = new Date();
  return {
    date: now.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' }),
    time: now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    week: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][now.getDay()],
  };
};

// 动态更新数据的函数
export const updateDynamicData = () => {
  schoolData.todayBinding = random(120, 200);
  return {
    ...schoolData,
    timestamp: new Date().toISOString(),
  };
};
