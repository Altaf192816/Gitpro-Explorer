import { Box, Stack, Tab, Tabs } from '@mui/material';

import { TabProps } from './TabPanel.types';

export const TabsPanel = (props: TabProps) => {
  const { components, activeTab, onTabChange } = props;

  return (
    <>
      <Stack
        borderBottom={1}
        borderColor='divider'
        flexDirection='row'
        justifyContent='center'
      >
        <Tabs
          variant='scrollable'
          scrollButtons='auto'
          allowScrollButtonsMobile
          value={activeTab}
          onChange={onTabChange}
          aria-label='tabs component'
        >
          {components.map((component, index) => (
            <Tab
              wrapped
              label={component.tabHeading}
              key={component.tabHeading}
              id={`tab-${index}`}
              aria-controls={`tabpanel-${index}`}
            />
          ))}
        </Tabs>
      </Stack>
      {components.map((component, index) => (
        <Stack
          key={component.tabHeading}
          role='tabpanel'
          hidden={activeTab !== index}
          id={`tabpanel-${index}`}
          aria-labelledby={`tab-${index}`}
          flexDirection='row'
          justifyContent='center'
        >
          {activeTab === index && (
            <Box padding={4} overflow='auto' minWidth='100%' textAlign='center'>
              {component.component}
            </Box>
          )}
        </Stack>
      ))}
    </>
  );
};
