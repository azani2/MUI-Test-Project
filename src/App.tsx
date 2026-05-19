import { Container, Typography, Paper, Box, Button } from "@mui/material"
import FavoriteIcon from '@mui/icons-material/Favorite'

const postList = ["Post 1", "Post 2", "Post 3"]

function App() {
  return (
    <Container>
      <Typography 
      variant="h2"
      sx={{
        my: 4,
        textAlign: "center",
        color: "primary.main"
      }}>Dashboard</Typography>
      <Box 
      sx={{ 
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        gap: 4
        }}>
          {postList.map((p => 
            <Paper elevation={3} sx={{ width: { xs: 1, md: 320 } }}>
              <Box sx={{ m: 3, p: 2 }}>
                <Typography variant="h4">{p}</Typography>
                <Typography sx={{ mt: 2, mb: 2 }}>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit soluta nihil debitis! Soluta blanditiis repellendus totam aliquam ad? Repudiandae earum distinctio, nesciunt aut neque, nobis minima officiis ratione odit a quae est optio praesentium in itaque dolorum voluptatibus dolorem. Consectetur nesciunt eaque vitae ipsum, eos ipsa iusto consequuntur dolore fuga.
                </Typography>
                <Button sx={{ color: "primary.dark" }} variant="contained"><FavoriteIcon sx={{ color: "primary.light" }}/></Button>
              </Box>
            </Paper>
          ))}
      </Box>
      
    </Container>
  )
}

export default App
