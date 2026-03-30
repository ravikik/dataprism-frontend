import {
  Drawer, Box, Typography, Divider, List, ListItem, ListItemButton,
  ListItemText, ListItemIcon, IconButton, Button,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ChatIcon from '@mui/icons-material/Chat';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { Conversation } from '../../hooks/useConversations';

interface ConversationDrawerProps {
  open: boolean;
  onClose: () => void;
  conversations: Conversation[];
  activeConvoId: string | null;
  onNew: () => void;
  onSwitch: (convo: Conversation) => void;
  onDelete: (id: string) => void;
}

export default function ConversationDrawer({
  open, onClose, conversations, activeConvoId, onNew, onSwitch, onDelete,
}: ConversationDrawerProps) {
  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{ '& .MuiDrawer-paper': { width: 320, pt: 2 } }}
    >
      <Box sx={{ px: 2, pb: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Conversation History</Typography>
        <Button size="small" startIcon={<AddIcon />} onClick={() => { onNew(); onClose(); }}>
          New
        </Button>
      </Box>
      <Divider />
      <List sx={{ flex: 1, overflow: 'auto' }}>
        {conversations.length === 0 && (
          <ListItem>
            <ListItemText
              secondary="No conversations yet"
              sx={{ textAlign: 'center', opacity: 0.6 }}
            />
          </ListItem>
        )}
        {conversations.map(convo => (
          <ListItemButton
            key={convo.id}
            selected={convo.id === activeConvoId}
            onClick={() => { onSwitch(convo); onClose(); }}
            sx={{ py: 1 }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <ChatIcon sx={{ fontSize: 18, opacity: 0.6 }} />
            </ListItemIcon>
            <ListItemText
              primary={convo.title}
              secondary={`${convo.messages.length} messages · ${new Date(convo.updatedAt).toLocaleDateString()}`}
              primaryTypographyProps={{ fontSize: '0.82rem', noWrap: true, fontWeight: convo.id === activeConvoId ? 600 : 400 }}
              secondaryTypographyProps={{ fontSize: '0.7rem' }}
            />
            <IconButton
              size="small"
              onClick={(e) => { e.stopPropagation(); onDelete(convo.id); }}
              sx={{ opacity: 0.4, '&:hover': { opacity: 1 } }}
            >
              <DeleteOutlineIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
