import {
  Box, Typography, Paper, Stack, Alert, Divider, Card, CardContent,
  Stepper, Step, StepLabel, StepContent, Chip, alpha,
} from '@mui/material';
import CloudIcon from '@mui/icons-material/Cloud';
import SecurityIcon from '@mui/icons-material/Security';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LockIcon from '@mui/icons-material/Lock';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

export default function AzureADSSOPage() {
  const authSteps = [
    {
      label: 'User initiates login',
      description: 'User clicks "Sign in with Databricks" in DataPrism',
    },
    {
      label: 'OAuth redirect to Databricks',
      description: 'DataPrism redirects to Databricks OAuth endpoint',
    },
    {
      label: 'Databricks detects Azure AD SSO',
      description: 'Databricks recognizes workspace has Azure AD configured',
    },
    {
      label: 'Azure AD authentication',
      description: 'User authenticates with Azure AD (email + password or MFA)',
    },
    {
      label: 'Conditional Access evaluation',
      description: 'Azure AD evaluates policies: device compliance, location, risk level',
    },
    {
      label: 'Databricks OAuth callback',
      description: 'Azure AD returns to Databricks with authentication token',
    },
    {
      label: 'Token exchange',
      description: 'Databricks issues OAuth tokens to DataPrism',
    },
    {
      label: 'Unity Catalog permissions',
      description: 'User accesses data based on Azure AD groups mapped to Unity Catalog',
    },
  ];

  const benefits = [
    {
      icon: <SecurityIcon />,
      title: 'Centralized Identity',
      description: 'Single source of truth for user identities across your organization',
    },
    {
      icon: <VerifiedUserIcon />,
      title: 'Enhanced Security',
      description: 'Multi-factor authentication, conditional access, and identity protection',
    },
    {
      icon: <AdminPanelSettingsIcon />,
      title: 'Simplified Management',
      description: 'Manage users and groups in Azure AD, automatically synced to Databricks',
    },
    {
      icon: <LockIcon />,
      title: 'Compliance Ready',
      description: 'Meet enterprise security requirements with Azure AD governance',
    },
  ];

  return (
    <Box sx={{ height: '100%', overflow: 'auto', pt: 3, px: 3, pb: 3 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
            <CloudIcon sx={{ color: 'primary.main', fontSize: 40 }} />
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              DataPrism with Databricks + Azure AD SSO
            </Typography>
          </Stack>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
            Enterprise-grade authentication with Azure Active Directory Single Sign-On
          </Typography>
        </Box>

        {/* Overview Alert */}
        <Alert severity="info" icon={<CheckCircleIcon />} sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Works Transparently
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
            DataPrism automatically works with Azure AD SSO through Databricks OAuth—no additional configuration needed!
            When your Databricks workspace is integrated with Azure AD, DataPrism inherits all SSO capabilities.
          </Typography>
        </Alert>

        {/* What is Azure AD SSO */}
        <Paper elevation={0} sx={{ p: 2.5, mb: 3, border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            What is Azure AD SSO Integration?
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            Azure Active Directory (Azure AD) Single Sign-On allows your Databricks workspace to use your organization's
            Azure AD as the identity provider. When configured, users authenticate through Azure AD instead of creating
            separate Databricks credentials.
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            DataPrism leverages Databricks OAuth 2.0, which automatically integrates with Azure AD when configured in
            your Databricks workspace. This means users get the full benefits of Azure AD security policies, MFA,
            conditional access, and identity protection—all without any special DataPrism configuration.
          </Typography>
        </Paper>

        {/* Authentication Flow */}
        <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Authentication Flow with Azure AD SSO
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
            Here's what happens when a user logs into DataPrism with Azure AD SSO enabled:
          </Typography>

          <Stepper orientation="vertical">
            {authSteps.map((step, index) => (
              <Step key={step.label} active={true} completed={true}>
                <StepLabel>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {step.label}
                  </Typography>
                </StepLabel>
                <StepContent>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {step.description}
                  </Typography>
                </StepContent>
              </Step>
            ))}
          </Stepper>
        </Paper>

        {/* Benefits */}
        <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
            Benefits of Azure AD SSO Integration
          </Typography>
          
          <Stack spacing={2}>
            {benefits.map((benefit) => (
              <Card key={benefit.title} variant="outlined">
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: 1,
                        bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                        color: 'primary.main',
                      }}
                    >
                      {benefit.icon}
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {benefit.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {benefit.description}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Paper>

        {/* Azure AD Features */}
        <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Azure AD Features Supported
          </Typography>

          <Stack spacing={2}>
            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Multi-Factor Authentication (MFA)
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', pl: 3.5 }}>
                Enforce MFA policies (SMS, authenticator app, FIDO2) for all DataPrism users through Azure AD
              </Typography>
            </Box>

            <Divider />

            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Conditional Access Policies
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', pl: 3.5, mb: 1 }}>
                Apply granular access controls based on:
              </Typography>
              <Stack spacing={0.5} sx={{ pl: 5 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  • Device compliance (managed devices only)
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  • User location (IP ranges, countries)
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  • Sign-in risk level (impossible travel, anonymous IP)
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  • Application sensitivity (require MFA for DataPrism)
                </Typography>
              </Stack>
            </Box>

            <Divider />

            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Azure AD Identity Protection
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', pl: 3.5 }}>
                Automatic detection and remediation of identity-based risks (leaked credentials, suspicious sign-ins)
              </Typography>
            </Box>

            <Divider />

            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Privileged Identity Management (PIM)
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', pl: 3.5 }}>
                Just-in-time access for elevated permissions with approval workflows and access reviews
              </Typography>
            </Box>

            <Divider />

            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Group-Based Access Control
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', pl: 3.5 }}>
                Map Azure AD security groups to Unity Catalog permissions via SCIM provisioning
              </Typography>
            </Box>

            <Divider />

            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Audit Logging
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', pl: 3.5 }}>
                All authentication events logged in Azure AD sign-in logs for compliance and security monitoring
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* Permission Flow */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            How Permissions Work
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            When Azure AD SSO is configured with SCIM provisioning, permission management becomes seamless:
          </Typography>

          <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: 'primary.main' }}>
                1. Azure AD → Databricks Sync
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                SCIM automatically syncs users and groups from Azure AD to Databricks Unity Catalog
              </Typography>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: 'primary.main' }}>
                2. Unity Catalog Permissions
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Grant permissions to Azure AD groups (e.g., "Data_Analysts" can SELECT from sales schema)
              </Typography>
            </CardContent>
          </Card>

          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: 'primary.main' }}>
                3. DataPrism Access Control
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                When users authenticate via DataPrism, they inherit their Azure AD group memberships and Unity Catalog permissions
              </Typography>
            </CardContent>
          </Card>
        </Paper>

        {/* Setup Requirements */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Setup Requirements
          </Typography>

          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
              Databricks Configuration Required
            </Typography>
            <Typography variant="body2">
              Azure AD SSO must be configured in your Databricks workspace by a workspace administrator.
              DataPrism does not require any additional configuration—it works automatically!
            </Typography>
          </Alert>

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Prerequisites (Databricks Admin Setup):
          </Typography>
          <Stack spacing={1} sx={{ pl: 2, mb: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • Azure AD Premium P1 or P2 license (for conditional access and PIM)
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • Databricks Premium or Enterprise plan
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • Workspace administrator access in both Azure AD and Databricks
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • Azure AD enterprise application for Databricks
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • SCIM provisioning configured (recommended)
            </Typography>
          </Stack>

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            DataPrism Configuration:
          </Typography>
          <Stack spacing={1} sx={{ pl: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • Standard OAuth 2.0 setup (see OAuth Setup Guide)
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • No additional configuration needed for Azure AD
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • Azure AD authentication happens transparently through Databricks OAuth
            </Typography>
          </Stack>
        </Paper>

        {/* Example Policies */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Example: Conditional Access Policy for DataPrism
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            Here's an example conditional access policy you might configure in Azure AD:
          </Typography>

          <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.900', mb: 2 }}>
            <Typography variant="body2" component="pre" sx={{ fontFamily: 'monospace', color: 'grey.300', m: 0 }}>
{`Policy Name: DataPrism High-Security Access

Assignments:
  Users: All users accessing Databricks
  Cloud apps: Azure Databricks
  Conditions:
    - Sign-in risk: Medium and above
    - Device platforms: All

Access Controls:
  Grant:
    ✓ Require multi-factor authentication
    ✓ Require device to be marked as compliant
    ✓ Require approved client app
  Session:
    - Sign-in frequency: Every 8 hours
    - Persistent browser session: No

Enable Policy: Report-only (test), then On`}
            </Typography>
          </Paper>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            This policy ensures that any user accessing DataPrism through Databricks must use MFA and a compliant device,
            with sessions expiring every 8 hours for enhanced security.
          </Typography>
        </Paper>

        {/* Troubleshooting */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Troubleshooting
          </Typography>

          <Stack spacing={2}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                "Conditional access policy blocked" error
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Your device or location doesn't meet Azure AD policy requirements. Contact your IT admin or use a compliant device.
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                "User not found in Databricks" error
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Your Azure AD user hasn't been provisioned to Databricks. Ensure SCIM provisioning is enabled and your user/group is assigned.
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                MFA prompt on every login
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Expected behavior if session frequency is set to "Every time" in conditional access. Adjust session policies if needed.
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                Permission denied after login
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Your Azure AD groups haven't been granted permissions in Unity Catalog. Contact your Databricks admin to grant access.
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* Security Best Practices */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Security Best Practices
          </Typography>

          <Stack spacing={1.5}>
            <Stack direction="row" spacing={1} alignItems="flex-start">
              <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20, mt: 0.25 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Enable MFA for all users
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Require MFA through Azure AD conditional access policies
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="flex-start">
              <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20, mt: 0.25 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Use device compliance requirements
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Restrict access to managed, compliant devices through Intune
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="flex-start">
              <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20, mt: 0.25 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Implement risk-based policies
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Block or require additional verification for high-risk sign-ins
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="flex-start">
              <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20, mt: 0.25 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Enable SCIM provisioning
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Automatically sync users and groups for centralized identity management
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="flex-start">
              <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20, mt: 0.25 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Monitor sign-in logs
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Review Azure AD sign-in logs regularly for suspicious activity
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="flex-start">
              <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20, mt: 0.25 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Use PIM for admin access
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Implement just-in-time access for Databricks workspace administrators
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Paper>

        {/* Additional Resources */}
        <Paper elevation={0} sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Additional Resources
          </Typography>

          <Stack spacing={1}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • <strong>Databricks Azure AD Integration:</strong>{' '}
              <a
                href="https://docs.databricks.com/administration-guide/users-groups/single-sign-on/azure-ad.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Databricks Documentation
              </a>
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • <strong>Azure AD Conditional Access:</strong>{' '}
              <a
                href="https://learn.microsoft.com/en-us/azure/active-directory/conditional-access/overview"
                target="_blank"
                rel="noopener noreferrer"
              >
                Microsoft Documentation
              </a>
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • <strong>SCIM Provisioning:</strong>{' '}
              <a
                href="https://docs.databricks.com/administration-guide/users-groups/scim/index.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                Databricks SCIM Guide
              </a>
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • <strong>DataPrism OAuth Setup:</strong> See OAUTH_SETUP.md in the backend repository
            </Typography>
          </Stack>
        </Paper>

        {/* Bottom CTA */}
        <Alert severity="success" icon={<IntegrationInstructionsIcon />} sx={{ mt: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
            Ready to Get Started?
          </Typography>
          <Typography variant="body2">
            Configure OAuth in DataPrism following the OAuth Setup Guide. If your Databricks workspace already has
            Azure AD SSO enabled, DataPrism will automatically use it—no additional configuration needed!
          </Typography>
        </Alert>
      </Box>
    </Box>
  );
}
