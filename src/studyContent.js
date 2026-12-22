export const studyTopics = [
  {
    title: 'Introduction to Data Analysis', subtitle: 'Data, information, data types and the analysis process',
    sections: [
      { heading: '1. What is data?', body: 'Data are raw facts, figures, observations or measurements collected for reference or analysis. Examples include students’ names, ages, examination scores and daily sales figures.' },
      { heading: '2. Data and information', body: 'Information is data that has been processed and given meaning. For example, scores of 60, 70 and 80 are data; calculating their average of 70 produces useful information.', key: 'Remember: Data is raw; information is meaningful processed data.' },
      { heading: '3. What is data analysis?', body: 'Data analysis is the systematic process of collecting, cleaning, organizing, transforming and interpreting data to discover useful information and support decision-making. It helps identify patterns, solve problems, make predictions and draw conclusions.' },
      { heading: '4. Important terms', bullets: ['Dataset — a collection of related data.', 'Variable — a characteristic that can change.', 'Observation — one recorded case or entry.', 'Population — the entire group being studied.', 'Sample — a smaller selected part of the population.', 'Data processing — converting raw data into a useful form.'], example: 'Example: If a university has 10,000 students and a researcher studies 500, the population is 10,000 and the sample is 500.' },
      { heading: '5. Types of data', bullets: ['Qualitative (categorical): describes qualities or categories. Nominal categories have no natural order (colour, department); ordinal categories have an order (low, medium, high).', 'Quantitative (numerical): expressed as numbers. Discrete data are countable (number of books); continuous data are measurable and may include decimals (height, weight, temperature).'], key: 'Nominal = no order; ordinal = ordered; discrete = count; continuous = measurement.' },
      { heading: '6. Primary and secondary data', bullets: ['Primary data is collected firsthand by the researcher, such as through interviews, surveys and experiments.', 'Secondary data has already been collected by someone else, such as journals, census reports and published databases.'] },
      { heading: '7. Data analysis process', bullets: ['Collection — gather relevant data.', 'Cleaning — identify and handle errors.', 'Organization — arrange data systematically.', 'Analysis — examine data and find patterns.', 'Interpretation — explain what results mean.', 'Presentation — communicate findings using reports or charts.'] }
    ],
    revision: ['Raw facts = data.', 'Processed meaningful data = information.', 'Entire group = population; part of it = sample.', 'Firsthand collection = primary data; already-published data = secondary data.']
  },
  {
    title: 'Data Collection, Processing and Cleaning', subtitle: 'Collection methods, sampling, validation and data quality',
    sections: [
      { heading: '1. Data collection', body: 'Data collection is the systematic gathering of information relevant to a research question or task.' },
      { heading: '2. Methods of data collection', bullets: ['Questionnaire — written questions answered by respondents.', 'Interview — asking participants questions directly.', 'Observation — watching and recording events or behaviour.', 'Experiment — controlled testing to examine an effect.', 'Focus group — a small guided group discussion used to gather opinions.'] },
      { heading: '3. Sampling', body: 'A sample is selected from a population when studying every member is impractical. A good sample should represent the population as fairly as possible.' },
      { heading: '4. Sampling techniques', bullets: ['Simple random — members have a chance of being selected.', 'Systematic — select at a fixed interval, such as every 5th person.', 'Stratified — divide the population into groups and select from each group.', 'Cluster — select entire groups or clusters.', 'Convenience — select people who are easily available.', 'Purposive — select participants because they meet specific study requirements.'] },
      { heading: '5. Data processing and cleaning', body: 'Data processing converts raw data into a useful form. Data cleaning identifies and handles problems such as missing values, duplicate records, inconsistent formats and inaccurate entries.' },
      { heading: '6. Data validation', body: 'Data validation checks whether data follow specified rules. Example: checking that an examination score is between 0 and 100. Validation checks rules; cleaning handles data problems.', key: 'Cleaning = identify and handle problems. Validation = check whether data meet rules.' },
      { heading: '7. Sampling problems', bullets: ['Sampling bias — systematic distortion caused by an unrepresentative sample.', 'Sampling error — difference between a sample result and the true population value because only a sample was studied.'] }
    ],
    revision: ['Written questions = questionnaire.', 'Watching and recording = observation.', 'Every 5th person = systematic sampling.', 'Samples from each group = stratified sampling.', 'Entire groups = cluster sampling.', 'Unrepresentative selection = sampling bias.']
  },
  {
    title: 'Statistics and Basic Calculations', subtitle: 'Mean, median, mode, range, frequency, percentage and probability',
    sections: [
      { heading: '1. Descriptive statistics', body: 'Descriptive statistics summarize and describe the main features of a dataset. Mean, median and mode are measures of central tendency.' },
      { heading: '2. Mean (average)', body: 'The mean is the sum of all values divided by the number of values.', formula: 'Mean = Sum of values ÷ Number of values', example: 'For 2, 4, 6, 8, 10: sum = 30; number of values = 5; mean = 30 ÷ 5 = 6.' },
      { heading: '3. Median (middle value)', body: 'The median is the middle value after arranging data in ascending or descending order.', bullets: ['Odd number of values: the single middle value is the median.', 'Even number of values: add the two middle values and divide by 2.'], example: 'For 2, 4, 6, 8, the median is (4 + 6) ÷ 2 = 5.', key: 'Always arrange the values before finding the median.' },
      { heading: '4. Mode (most frequent value)', body: 'The mode is the value that appears most often. For 2, 3, 3, 4, 5, the mode is 3. A dataset may be unimodal, bimodal, multimodal or have no mode.' },
      { heading: '5. Range', body: 'Range measures the spread between the highest and lowest values.', formula: 'Range = Maximum value − Minimum value', example: 'For 5, 10, 15, 20, 25: range = 25 − 5 = 20.' },
      { heading: '6. Frequency distribution', body: 'A frequency distribution shows how often each value or category occurs. If the score 20 occurs four times, its frequency is 4.' },
      { heading: '7. Percentages and probability', formula: 'Percentage = (Part ÷ Whole) × 100', example: '20% of 250 = (20 ÷ 100) × 250 = 50.', bullets: ['Probability = Number of favourable outcomes ÷ Total equally likely outcomes.', 'For a fair coin, probability of a head = 1 ÷ 2 = 0.5.'] },
      { heading: '8. Outliers and spread', body: 'An outlier is an observation unusually far from other values. The mean can be strongly affected by extreme outliers; the median is often less affected.' }
    ],
    revision: ['Mean = average; median = middle; mode = most frequent.', 'Range = highest − lowest.', 'Arrange data before finding the median.', 'An extreme outlier can affect the mean.']
  },
  {
    title: 'Data Visualization and Presentation', subtitle: 'Charts, graphs, tables and interpretation',
    sections: [
      { heading: '1. What is data visualization?', body: 'Data visualization presents data using graphical representations such as charts, graphs and diagrams. It makes information easier to understand, compare and communicate, and helps reveal patterns, trends and unusual values.' },
      { heading: '2. Types of charts and graphs', bullets: ['Bar chart — compares categories; bars are separated.', 'Pie chart — shows parts of a whole as circular slices; a complete pie is 100% or 360°.', 'Line graph — shows changes or trends over time using connected points.', 'Histogram — displays frequency distributions of continuous numerical data grouped into intervals; bars normally touch.', 'Scatter plot — uses dots to show the relationship between two numerical variables.'] },
      { heading: '3. Pie chart calculation', formula: 'Angle = (Category value ÷ Total) × 360°', example: 'If 5 out of 20 students study Computer Science: (5 ÷ 20) × 360° = 90°.' },
      { heading: '4. Correlation', bullets: ['Positive correlation — two variables tend to increase together.', 'Negative correlation — one variable tends to decrease as the other increases.', 'No correlation — no clear relationship is visible.'], key: 'Correlation alone does not prove causation.' },
      { heading: '5. Tables and frequency tables', body: 'A table organizes information into rows and columns. A frequency table shows how often values or categories occur.' },
      { heading: '6. Reading a graph', bullets: ['Title — what the graph is about.', 'X-axis — normally horizontal.', 'Y-axis — normally vertical.', 'Legend — explains colours or symbols.', 'Scale — numerical measurement intervals.', 'Trend — general direction: increasing, decreasing or stable.'], example: 'If monthly sales are 100, 150, 200 and 250, the highest is 250, the lowest is 100, the difference is 150 and the trend is increasing.' },
      { heading: '7. Important terms and tools', bullets: ['Outlier — a value unusually far from others.', 'Dashboard — visual display of important information.', 'Infographic — visual presentation combining information and graphics.', 'Excel and Google Sheets — tables and charts; Power BI and Tableau — dashboards and visualization; Python and R — analysis and visualization.'] }
    ],
    revision: ['Compare categories = bar chart.', 'Parts of a whole = pie chart.', 'Changes over time = line graph.', 'Continuous grouped data = histogram.', 'Relationship between two numerical variables = scatter plot.', 'Histogram bars touch; bar chart bars have spaces.']
  },
  {
    title: 'Excel and Spreadsheet Fundamentals', subtitle: 'Workbook structure, cell references, formulas, functions and data tools',
    sections: [
      { heading: '1. What is Microsoft Excel?', body: 'Microsoft Excel is a spreadsheet application used to store, organize, calculate, analyze and visualize data. Other spreadsheet applications include Google Sheets and LibreOffice Calc.' },
      { heading: '2. Important terminology', bullets: ['Workbook — an Excel file containing one or more worksheets.', 'Worksheet — a spreadsheet page inside a workbook.', 'Row — horizontal arrangement of cells.', 'Column — vertical arrangement of cells.', 'Cell — intersection of a row and column.', 'Cell address — unique reference such as A1.', 'Range — group of selected cells, such as A1:A5.', 'Formula bar — displays or edits cell contents; Ribbon — contains Excel commands and tools.'], key: 'A1 means column A, row 1. A1:A5 means cells A1 through A5.' },
      { heading: '3. Cell references', bullets: ['Relative reference (A1) changes automatically when copied.', 'Absolute reference ($A$1) keeps both column and row fixed.', 'Mixed reference ($A1 or A$1) fixes only the column or only the row.'], key: 'The dollar sign ($) locks a row, column or both.' },
      { heading: '4. Excel formulas', body: 'A formula is an expression used to perform calculations. Excel formulas normally begin with the equals sign (=).', bullets: ['=A1+B1 — addition.', '=A1-B1 — subtraction.', '=A1*B1 — multiplication.', '=A1/B1 — division.', '=A1^2 — power.', '=(A1+B1)/2 — average of two cells.'], example: 'If A1 = 10 and B1 = 5, then =A1+B1 gives 15; =A1*B1 gives 50.' },
      { heading: '5. Important functions', bullets: ['SUM — adds values.', 'AVERAGE — calculates the arithmetic mean.', 'MAX — finds the largest value.', 'MIN — finds the smallest value.', 'COUNT — counts cells containing numbers.', 'IF — tests a condition and returns a result based on it.'] },
      { heading: '6. Sorting and filtering', bullets: ['Sorting arranges data in an order, such as alphabetically or numerically.', 'Filtering displays records that meet selected conditions without showing every record.'] },
      { heading: '7. Common errors and shortcuts', bullets: ['#DIV/0! — a formula attempts to divide by zero or an empty denominator.', '#VALUE! — an inappropriate value or data type is used.', '#REF! — an invalid cell reference.', 'Ctrl + S — saves a workbook.'] }
    ],
    revision: ['Workbook = Excel file; worksheet = page inside it.', 'Rows are horizontal; columns are vertical.', 'Formulas normally start with =.', 'SUM adds; AVERAGE finds mean; MAX highest; MIN lowest; COUNT numeric cells.', 'Sorting arranges; filtering displays selected records.']
  },
  {
    title: 'Data Interpretation, Research Methods and Data Ethics', subtitle: 'Understanding findings, research quality and responsible data use',
    sections: [
      { heading: '1. Data interpretation', body: 'Data interpretation is the process of explaining what analyzed data mean. It involves identifying patterns, comparing results, considering the context and drawing conclusions supported by the evidence.' },
      { heading: '2. Descriptive and inferential statistics', bullets: ['Descriptive statistics summarize the data collected, using measures such as mean, median, mode, tables and charts.', 'Inferential statistics use sample data to make estimates or draw conclusions about a larger population.'] },
      { heading: '3. Research question and hypothesis', bullets: ['A research question states what a study seeks to investigate.', 'A hypothesis is a testable prediction or proposed explanation.', 'A conclusion should be based on the results and should not claim more than the evidence supports.'] },
      { heading: '4. Reliability and validity', bullets: ['Reliability — consistency of measurements or research results.', 'Validity — whether a method or instrument measures what it is intended to measure.'], key: 'Reliability = consistency. Validity = accuracy of what is being measured.' },
      { heading: '5. Bias and limitations', body: 'Bias is a systematic influence that can distort data collection, analysis or interpretation. A limitation is a constraint that affects what a study can conclude. Researchers should acknowledge limitations and avoid presenting uncertain findings as facts.' },
      { heading: '6. Research ethics', bullets: ['Informed consent — participants are told about the study and agree to take part.', 'Privacy — respect individuals’ personal information.', 'Confidentiality — protect information shared by participants.', 'Honesty — do not invent, alter or hide results to mislead.', 'Responsible use — collect only relevant information and use it for the stated purpose.'] },
      { heading: '7. Presenting conclusions', body: 'Use clear language, relevant tables or charts and evidence from the analysis. Distinguish observed results from assumptions, and explain important limitations.' }
    ],
    revision: ['A testable prediction = hypothesis.', 'Consistency = reliability.', 'Measures what it should = validity.', 'Informed consent means participants understand the study and agree.', 'Never fabricate or deliberately misrepresent results.']
  },
  {
    title: 'Data Analysis Tools', subtitle: 'Excel, SQL, Python, R, Power BI, Tableau and other tools',
    sections: [
      { heading: '1. Microsoft Excel', body: 'Excel is a spreadsheet application used to organize, calculate, analyze and visualize data. It supports tables, formulas, functions, sorting, filtering and charts.' },
      { heading: '2. SQL — Structured Query Language', body: 'SQL is a language used to communicate with relational databases.', bullets: ['SELECT — retrieves data.', 'FROM — specifies the table.', 'WHERE — filters records.', 'INSERT — adds records.', 'UPDATE — modifies data.', 'DELETE — removes records.', 'ORDER BY — sorts query results.', 'GROUP BY — groups records.'], example: 'SELECT * FROM Students; retrieves all columns and records from the Students table.' },
      { heading: '3. Python', body: 'Python is a programming language used for data analysis, automation and other computing tasks.', bullets: ['Pandas — data manipulation and analysis.', 'NumPy — numerical computing.', 'Matplotlib — plots and graphs.', 'Scikit-learn — machine-learning tools.'] },
      { heading: '4. R', body: 'R is a programming language especially associated with statistical computing and graphics.' },
      { heading: '5. Power BI', body: 'Power BI is a business intelligence tool used to analyze data and create interactive dashboards and reports. It can connect data sources and help visualize business performance.' },
      { heading: '6. Other important tools', bullets: ['Tableau — data visualization and dashboards.', 'Google Sheets — online spreadsheet application.', 'SPSS — statistical analysis.', 'Microsoft Access — database management.'] },
      { heading: '7. How tools work together', bullets: ['Collection — surveys, forms and databases.', 'Storage and retrieval — databases and SQL.', 'Cleaning and analysis — Excel, Python, R and SPSS.', 'Visualization and reporting — Power BI, Tableau and Excel.', 'Decision-making — use insights to make informed decisions.'], example: 'A project may use SQL to retrieve records, Python to clean and analyze them, and Power BI to present findings in a dashboard.' }
    ],
    revision: ['Excel → spreadsheets and calculations.', 'SQL → relational database queries.', 'Python → programming and data analysis.', 'R → statistical computing.', 'Power BI → interactive dashboards.', 'Tableau → data visualization.', 'SPSS → statistical analysis.', 'Pandas → data manipulation; NumPy → numerical computing; Matplotlib → graphs.']
  }
];
