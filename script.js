// 移动端导航菜单切换：控制展开状态与无障碍属性
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobileNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// 点击任意导航链接后收起移动端菜单，保持浏览路径简洁
const navLinks = document.querySelectorAll('.desktop-nav a, .mobile-nav a');
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// 滚动渐入动画：使用 IntersectionObserver 在板块进入视口时添加可见类
const fadeSections = document.querySelectorAll('.section-fade');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

fadeSections.forEach((section) => fadeObserver.observe(section));

// 导航高亮：根据当前滚动位置同步顶部导航状态
const sectionIds = ['product', 'cases', 'enablement', 'resources'];
const trackedSections = sectionIds.map((id) => document.getElementById(id));
const desktopLinks = Array.from(document.querySelectorAll('.desktop-nav a'));

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    desktopLinks.forEach((link) => {
      link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 });

trackedSections.forEach((section) => navObserver.observe(section));

// 服务流程交互：点击或键盘聚焦步骤时，高亮节点并更新详情说明
const processDetails = [
  {
    title: '需求提出',
    text: '客户提交目标行业、目标地区、数据字段、系统环境与业务目标，我们将在 1 个工作日内完成需求初筛。'
  },
  {
    title: '方案共创',
    text: '数据顾问梳理业务场景，技术工程师确认调用方式、吞吐量、鉴权策略与安全边界，形成可执行方案。'
  },
  {
    title: '数据验证',
    text: '交付样例数据、字段字典、更新频率与准确率评估，确保数据口径与业务判断保持一致。'
  },
  {
    title: '接口联调',
    text: '完成测试环境开通、SDK 或 API 联调、Webhook 回调配置、日志监控与异常重试策略验证。'
  },
  {
    title: '数据调用',
    text: '进入正式调用后持续跟踪调用量、命中率、转化率与模型表现，并根据业务反馈进行迭代优化。'
  }
];

const processSteps = document.querySelectorAll('.process-step');
const processDetail = document.querySelector('#processDetail');

function activateProcessStep(step) {
  const index = Number(step.dataset.step);
  const detail = processDetails[index];

  processSteps.forEach((item) => item.classList.toggle('is-active', item === step));
  processDetail.innerHTML = `<strong>当前节点：${detail.title}</strong><p>${detail.text}</p>`;
}

processSteps.forEach((step) => {
  step.addEventListener('click', () => activateProcessStep(step));
  step.addEventListener('mouseenter', () => activateProcessStep(step));
});
