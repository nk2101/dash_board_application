import React, { useState } from 'react';
import './InterviewForm.css';

const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  nationality: '',
  gender: '',
  city: '',
  state: '',
  country: '',
  linkedIn: '',
  portfolioUrl: '',
  position: '',
  department: '',
  location: '',
  degreeType: '',
  fieldOfStudy: '',
  college: '',
  passoutYear: '',
  cgpaOrPercentage: '',
  certifications: '',
  experience: '',
  currentEmployer: '',
  currentCTC: '',
  employmentType: '',
  jobLevel: '',
  noticePeriod: '',
  preferredWorkMode: '',
  shiftPreference: '',
  expectedCTC: '',
  willingToRelocate: '',
  howDidYouHearAboutUs: '',
  whyDoYouWantToJoinUs: '',
  skills: '',
  strengths: '',
  tools: '',
  improvements: '',
  resume: null,
  comments: ''
};

function InterviewForm() {
  const [formData, setFormData] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'resume' ? files[0] : value
    });
  };

  const buildPayload = () => {
    const safeSplit = (value) =>
      (value || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

    return {
      firstName: formData.firstName || '',
      lastName: formData.lastName || '',
      email: formData.email,
      phone: formData.phone,
      dateOfBirth: formData.dateOfBirth || undefined,
      nationality: formData.nationality,
      gender: formData.gender,
      city: formData.city,
      state: formData.state,
      country: formData.country,
      linkedInUrl: formData.linkedIn,
      portfolioOrGithubUrl: formData.portfolioUrl,
      degreeType: formData.degreeType,
      fieldOfStudy: formData.fieldOfStudy,
      university: formData.college,
      graduationYear: formData.passoutYear ? Number(formData.passoutYear) : undefined,
      cgpaOrPercentage: formData.cgpaOrPercentage,
      certifications: formData.certifications,
      totalYearsOfExperience: formData.experience ? Number(formData.experience) : undefined,
      currentCompany: formData.currentEmployer,
      currentRole: formData.position,
      currentCTC: formData.currentCTC,
      employmentType: formData.employmentType,
      applyingForDepartment: formData.department,
      jobLevel: formData.jobLevel,
      workSummaryBio: formData.whyDoYouWantToJoinUs || formData.comments || formData.improvements || '',
      technicalSkills: safeSplit(formData.skills),
      softSkills: safeSplit(formData.strengths),
      toolsAndPlatforms: safeSplit(formData.tools),
      preferredWorkMode: formData.preferredWorkMode,
      shiftPreference: formData.shiftPreference,
      noticePeriod: formData.noticePeriod,
      expectedCTC: formData.expectedCTC,
      willingToRelocate: formData.willingToRelocate,
      howDidYouHearAboutUs: formData.howDidYouHearAboutUs,
      whyDoYouWantToJoinUs: formData.whyDoYouWantToJoinUs,
      resumeUrl: formData.resume ? formData.resume.name : undefined
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = buildPayload();

    try {
      const response = await fetch('http://localhost:5000/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Request failed: ${response.status} ${response.statusText} - ${errorBody}`);
      }

      const result = await response.json();
      console.log('Interview form submitted:', result);
      alert('Interview form submitted successfully!');
      setFormData(initialState);
    } catch (error) {
      console.error('Submission error:', error);
      alert(`Submission failed: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(initialState);
  };

  return (
    <div className="interview-form-container">
      <h1>MNC Interview Application Form</h1>
      <form className="interview-form" onSubmit={handleSubmit}>
        <section>
          <h2>Personal Details</h2>
          <label>
            First Name
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Last Name
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Phone
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            LinkedIn Profile
            <input
              type="url"
              name="linkedIn"
              value={formData.linkedIn}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/yourname"
            />
          </label>
        </section>

        <section>
          <h2>Job Details</h2>
          <label>
            Position Applied For
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Applying Department
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select department</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Data Science">Data Science</option>
              <option value="Product Management">Product Management</option>
              <option value="Design">Design</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Operations">Operations</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label>
            Preferred Location
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
            />
          </label>
        </section>

        <section>
          <h2>Education</h2>
          <label>
            Degree Type
            <select
              name="degreeType"
              value={formData.degreeType}
              onChange={handleChange}
              required
            >
              <option value="">Select degree</option>
              <option value="High School">High School</option>
              <option value="Diploma">Diploma</option>
              <option value="Bachelor's">Bachelor's</option>
              <option value="Master's">Master's</option>
              <option value="MBA">MBA</option>
              <option value="PhD">PhD</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label>
            Field of Study
            <input
              type="text"
              name="fieldOfStudy"
              value={formData.fieldOfStudy}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            University / Institution
            <input
              type="text"
              name="college"
              value={formData.college}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Graduation Year
            <input
              type="number"
              name="passoutYear"
              value={formData.passoutYear}
              onChange={handleChange}
              min="1900"
              max="2100"
            />
          </label>
          <label>
            CGPA / Percentage
            <input
              type="text"
              name="cgpaOrPercentage"
              value={formData.cgpaOrPercentage}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Certifications
            <input
              type="text"
              name="certifications"
              value={formData.certifications}
              onChange={handleChange}
            />
          </label>
        </section>

        <section>
          <h2>Experience</h2>
          <label>
            Total Years of Experience
            <input
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              min="0"
              max="30"
            />
          </label>
          <label>
            Current Employer
            <input
              type="text"
              name="currentEmployer"
              value={formData.currentEmployer}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Current Role
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Current CTC
            <input
              type="text"
              name="currentCTC"
              value={formData.currentCTC}
              onChange={handleChange}
            />
          </label>
          <label>
            Employment Type
            <select
              name="employmentType"
              value={formData.employmentType}
              onChange={handleChange}
            >
              <option value="">Select employment type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Freelance">Freelance</option>
              <option value="Internship">Internship</option>
              <option value="Other">Other</option>
            </select>
          </label>
        </section>

        <section>
          <h2>Preferences</h2>
          <label>
            Job Level
            <select
              name="jobLevel"
              value={formData.jobLevel}
              onChange={handleChange}
              required
            >
              <option value="">Select job level</option>
              <option value="Fresher">Fresher</option>
              <option value="Junior">Junior</option>
              <option value="Mid Level">Mid Level</option>
              <option value="Senior">Senior</option>
              <option value="Lead">Lead</option>
              <option value="Manager">Manager</option>
              <option value="Director">Director</option>
              <option value="VP">VP</option>
              <option value="C-Suite">C-Suite</option>
            </select>
          </label>
          <label>
            Preferred Work Mode
            <select
              name="preferredWorkMode"
              value={formData.preferredWorkMode}
              onChange={handleChange}
              required
            >
              <option value="">Select work mode</option>
              <option value="On-site">On-site</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </label>
          <label>
            Shift Preference
            <select
              name="shiftPreference"
              value={formData.shiftPreference}
              onChange={handleChange}
            >
              <option value="">Select shift</option>
              <option value="Day Shift">Day Shift</option>
              <option value="Evening Shift">Evening Shift</option>
              <option value="Night Shift">Night Shift</option>
              <option value="Flexible">Flexible</option>
            </select>
          </label>
          <label>
            Notice Period
            <select
              name="noticePeriod"
              value={formData.noticePeriod}
              onChange={handleChange}
              required
            >
              <option value="">Select notice period</option>
              <option value="Immediate">Immediate</option>
              <option value="15 Days">15 Days</option>
              <option value="1 Month">1 Month</option>
              <option value="2 Months">2 Months</option>
              <option value="3 Months">3 Months</option>
              <option value="More than 3 Months">More than 3 Months</option>
            </select>
          </label>
          <label>
            Expected CTC
            <input
              type="text"
              name="expectedCTC"
              value={formData.expectedCTC}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Willing to Relocate
            <select
              name="willingToRelocate"
              value={formData.willingToRelocate}
              onChange={handleChange}
              required
            >
              <option value="">Select relocation option</option>
              <option value="Yes, immediately">Yes, immediately</option>
              <option value="Yes, with 1-3 months notice">Yes, with 1-3 months notice</option>
              <option value="No, not willing to relocate">No, not willing to relocate</option>
            </select>
          </label>
          <label>
            How did you hear about us?
            <select
              name="howDidYouHearAboutUs"
              value={formData.howDidYouHearAboutUs}
              onChange={handleChange}
            >
              <option value="">Select source</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Job Portal">Job Portal</option>
              <option value="Company Website">Company Website</option>
              <option value="Referral">Referral</option>
              <option value="Social Media">Social Media</option>
              <option value="Campus Placement">Campus Placement</option>
              <option value="Other">Other</option>
            </select>
          </label>
        </section>

        <section>
          <h2>Skills & Assessment</h2>
          <label>
            Technical Skills
            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              rows="3"
              placeholder="JavaScript, React, Node.js"
              required
            />
          </label>
          <label>
            Soft Skills
            <textarea
              name="strengths"
              value={formData.strengths}
              onChange={handleChange}
              rows="3"
              placeholder="Communication, Problem solving"
            />
          </label>
          <label>
            Tools & Platforms
            <input
              type="text"
              name="tools"
              value={formData.tools}
              onChange={handleChange}
              placeholder="Git, VS Code"
            />
          </label>
          <label>
            Why do you want to join us?
            <textarea
              name="whyDoYouWantToJoinUs"
              value={formData.whyDoYouWantToJoinUs}
              onChange={handleChange}
              rows="4"
            />
          </label>
          <label>
            Resume Upload
            <input
              type="file"
              name="resume"
              accept=".pdf,.doc,.docx"
              onChange={handleChange}
            />
          </label>
        </section>

        <section>
          <h2>Additional Information</h2>
          <label>
            Comments
            <textarea
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              rows="4"
              placeholder="Any additional details or preferences"
            />
          </label>
        </section>

        <div className="button-row">
          <button type="submit">Submit Application</button>
          <button type="button" onClick={handleReset}>Reset Form</button>
        </div>
      </form>
    </div>
  );
}

export default InterviewForm;