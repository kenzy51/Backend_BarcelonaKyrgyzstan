import { Injectable } from '@nestjs/common';
import { CommentsEntity } from '@src/entities';
import { CommentAndChildrenDto } from '../dto';
type MyCallbackType = (commentId: number) => Promise<number>;

@Injectable()
export class CommentMapper {
  async addChildrenAmount(
    comments: CommentsEntity[],
    callbak: MyCallbackType,
  ): Promise<CommentAndChildrenDto[]> {
    const updateComments: CommentAndChildrenDto[] = [];
    for (const comment of comments) {
      const commentUpdate: CommentAndChildrenDto = {
        ...comment,
        childrenCount: 0,
      };
      commentUpdate.childrenCount = await callbak(comment.id);
      updateComments.push(commentUpdate);
    }
    return updateComments;
  }
}
