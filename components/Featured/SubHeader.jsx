import React from 'react'

const SKILL_GROUPS = [
  {
    title: 'Python & Data',
    body: 'Python, Pandas, NumPy, Matplotlib, Seaborn',
  },
  {
    title: 'SQL & Databases',
    body: 'SQL, MySQL, PostgreSQL, Data Analysis',
  },
  {
    title: 'Machine Learning',
    body: 'Scikit-learn, XGBoost, Random Forest, Logistic Regression, Decision Trees',
  },
  {
    title: 'ML Techniques',
    body: 'Feature Engineering, Hyperparameter Tuning, Cross-Validation, Classification, Regression, K-Means',
  },
  {
    title: 'Analytics & Statistics',
    body: 'EDA, Statistical Analysis, Hypothesis Testing, Predictive Modeling, Data Cleaning',
  },
  {
    title: 'BI & Tools',
    body: 'Power BI, Excel, Git, GitHub, Jupyter, Google Colab, Docker',
  },
]

const SubHeader = () => {
  return (
    <div className='relative md:absolute md:top-[72vh] left-0 md:left-1/2 w-full md:w-1/2 md:mt-0 z-10 flex flex-col md:items-start items-center px-5 md:px-0'>
      <div className='w-full md:w-full text-base md:text-2xl flex flex-col gap-3 md:gap-4 leading-relaxed md:leading-snug text-center md:text-left'>
        <p>
          Final-year B.Sc. Data Science student (CGPA 9.0) with hands-on experience building end-to-end machine learning pipelines using Python, Scikit-learn, and XGBoost across crop recommendation, HR analytics, and environmental forecasting domains.
        </p>
        <p>
          Skilled in EDA, feature engineering, hyperparameter tuning, and SQL-based data analysis with Power BI. Looking for entry-level Data Scientist / Data Analyst roles.
        </p>
      </div>

      <div className='about-inline-services w-full md:w-full mt-8 md:mt-12 h-auto md:h-[36vh]'>
        <div className='about-inline-services__head'>
          <span className='about-inline-services__label'>SKILLS</span>
        </div>
        <div className='about-inline-services__grid'>
          {SKILL_GROUPS.map((group) => (
            <article key={group.title} className='about-inline-services__item'>
              <h4>{group.title}</h4>
              <p>{group.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SubHeader
