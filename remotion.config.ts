import {Config} from '@remotion/cli/config';

// Fotos de cada vídeo ficam em videos/<slug>/imagens → staticFile('<slug>/imagens/x.jpg')
Config.setPublicDir('./videos');
Config.setVideoImageFormat('jpeg');
