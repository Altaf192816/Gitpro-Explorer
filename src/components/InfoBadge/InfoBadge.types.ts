import { SvgIconComponent } from '@mui/icons-material';

export type InfoBadgeProps = {
  /**
   * label text for the badge
   */
  label: string;
  /**
   * icon to display
   */
  Icon: SvgIconComponent;
  /**
   * quantity or count to display
   */
  count: number;
};
