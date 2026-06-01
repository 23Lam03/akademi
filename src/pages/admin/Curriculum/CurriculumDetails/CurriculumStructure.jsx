import CurriculumSubjectList from '../../../../components/curriculum/CurriculumSubjectList/CurriculumSubjectList';
import { mockSubjects } from '../../../../data/mock/mockSubjects';
import styles from './CurriculumStructure.module.css';

const CurriculumStructure = ({ curriculum }) => {
  return (
    <div className={styles.structure}>
      <CurriculumSubjectList curriculum={curriculum} subjects={mockSubjects} />
    </div>
  );
};

export default CurriculumStructure;
