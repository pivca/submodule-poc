import { useMemo, useState } from 'react'
import ExtensionIcon from '@mui/icons-material/Extension'
import RefreshIcon from '@mui/icons-material/Refresh'
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material'

const getRenderedAt = () =>
  new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date())

const SubmodulePocPanel = () => {
  const [reloadCount, setReloadCount] = useState(0)
  const renderedAt = useMemo(() => getRenderedAt(), [reloadCount])

  return (
    <Box
      sx={{
        height: '100%',
        overflow: 'auto',
        bgcolor: 'background.default',
        p: { xs: 2, md: 4 },
      }}
    >
      <Stack spacing={3} sx={{ maxWidth: 920 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <ExtensionIcon color="primary" />
          <Box>
            <Typography variant="h4" component="h1">
              Submodule POC
            </Typography>
            <Typography variant="body2" color="text.secondary">
              This screen is imported from a git submodule under
              src/features/submodule-poc.
            </Typography>
          </Box>
        </Stack>

        <Alert severity="success">
          Edit the submodule component and the parent Vite dev server should
          hot reload this route without being restarted.
        </Alert>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
          <Stack spacing={2}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
            >
              <Chip label="git submodule" color="primary" variant="outlined" />
              <Chip label="React feature" color="secondary" variant="outlined" />
              <Chip label="Vite HMR" variant="outlined" />
            </Stack>

            <Divider />

            <Typography>
              Parent route state is still normal React state, while the source
              for this panel can live and evolve in its own repository.
            </Typography>

            <Stack direction="row" spacing={2} alignItems="center">
              <Button
                variant="contained"
                startIcon={<RefreshIcon />}
                onClick={() => setReloadCount((count) => count + 1)}
              >
                Re-render
              </Button>
              <Typography variant="body2" color="text.secondary">
                Rendered at {renderedAt} · count {reloadCount}
              </Typography>
            </Stack>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  )
}

export default SubmodulePocPanel
