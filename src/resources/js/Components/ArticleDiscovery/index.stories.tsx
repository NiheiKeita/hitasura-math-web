import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from '@storybook/test'
import { ArticleDiscovery } from '.'
import { studyArticles } from '@/lib/articleCatalog'

const meta = {
    title: 'components/ArticleDiscovery',
    component: ArticleDiscovery,
    args: { articles: studyArticles },
    decorators: [(Story) => <div className="mx-auto max-w-6xl p-5"><Story /></div>],
} satisfies Meta<typeof ArticleDiscovery>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}

export const FindAnArticle: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        const search = canvas.getByLabelText('単元・困りごと・記号')
        await userEvent.click(canvas.getByRole('button', { name: '中2' }))
        await userEvent.selectOptions(canvas.getByLabelText('単元で絞る'), '関数')
        await userEvent.type(search, '交点')
        await expect(canvas.getByRole('status')).toHaveTextContent('1件の記事')
        await expect(canvas.getByRole('heading', { name: /一次関数の交点の求め方/ })).toBeVisible()
        await userEvent.clear(search)
        await userEvent.type(search, '存在しない検索語')
        await expect(canvas.getByRole('heading', { name: '条件に合う記事がありません' })).toBeVisible()
        await userEvent.click(canvas.getByRole('button', { name: '検索条件をすべて解除する' }))
        await expect(canvas.getByRole('status')).toHaveTextContent(`${studyArticles.length}件の記事`)
        await userEvent.type(search, 'ｓｉｎ')
        await expect(canvas.getByRole('heading', { name: /単位円でsin・cosの符号を読む/ })).toBeVisible()
        await expect(canvas.getByRole('heading', { name: /sin・cos・tanはどの辺を割る/ })).toBeVisible()
    },
}
